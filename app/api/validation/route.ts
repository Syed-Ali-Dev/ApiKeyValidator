import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { validateOpenAIKey } from '@/lib/validators/openai';
import { validateAnthropicKey } from '@/lib/validators/anthropic';
import { ValidationResponse } from '@/types/apiValidation';
import { saveApiKey, saveValidationHistory, getKeyPrefix } from '@/lib/database';

const validationSchema = z.object({
  apiKey: z.string().min(1, 'API key is required'),
  provider: z.enum(['openai', 'anthropic'], {
    message: 'Provider must be either openai or anthropic',
  }),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validation = validationSchema.safeParse(body);

    if (!validation.success) {
      const response: ValidationResponse = {
        success: false,
        error: {
          message: validation.error.issues[0].message,
          code: 'VALIDATION_ERROR',
        },
      };
      return NextResponse.json(response, { status: 400 });
    }

    const { apiKey, provider } = validation.data;

    // Security: Validate API key format
    if (provider === 'openai' && !apiKey.startsWith('sk-')) {
      const response: ValidationResponse = {
        success: false,
        error: {
          message: 'Invalid OpenAI API key format. Must start with "sk-"',
          code: 'INVALID_FORMAT',
        },
      };
      return NextResponse.json(response, { status: 400 });
    }

    if (provider === 'anthropic' && !apiKey.startsWith('sk-ant-')) {
      const response: ValidationResponse = {
        success: false,
        error: {
          message: 'Invalid Anthropic API key format. Must start with "sk-ant-"',
          code: 'INVALID_FORMAT',
        },
      };
      return NextResponse.json(response, { status: 400 });
    }

    // Perform validation based on provider
    let result;

    if (provider === 'openai') {
      result = await validateOpenAIKey(apiKey);
    } else {
      result = await validateAnthropicKey(apiKey);
    }

    // Save to database if valid and billing enabled
    if (result.valid && result.status === 'valid' && result.details?.billingEnabled) {
      await saveApiKey({
        apiKey,
        provider,
        status: result.status,
        billingEnabled: result.details.billingEnabled,
        organization: result.details.organization,
        models: result.details.models,
        rateLimitInfo: result.details.rateLimitInfo,
      });
    }

    // Save validation history
    await saveValidationHistory({
      provider,
      keyPrefix: getKeyPrefix(apiKey),
      status: result.status,
      billingEnabled: result.details?.billingEnabled || false,
      latency: result.latency,
    });

    const response: ValidationResponse = {
      success: true,
      data: result,
    };

    return NextResponse.json(response, { status: 200 });

  } catch (error: any) {
    console.error('Validation error:', error);

    const response: ValidationResponse = {
      success: false,
      error: {
        message: 'Internal server error during validation',
        code: 'INTERNAL_ERROR',
      },
    };

    return NextResponse.json(response, { status: 500 });
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
