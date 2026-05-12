import axios from 'axios';
import { ValidationResult } from '@/types/apiValidation';

export async function validateAnthropicKey(apiKey: string): Promise<ValidationResult> {
  const startTime = Date.now();

  try {
    // Test with a minimal message request to validate the key
    const response = await axios.post(
      'https://api.anthropic.com/v1/messages',
      {
        model: 'claude-3-haiku-20240307',
        max_tokens: 1,
        messages: [
          {
            role: 'user',
            content: 'Hi'
          }
        ]
      },
      {
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
        },
        timeout: 15000,
      }
    );

    const latency = Date.now() - startTime;

    if (response.status === 200) {
      const rateLimitHeaders = response.headers;
      const rateLimitInfo = {
        limit: parseInt(rateLimitHeaders['anthropic-ratelimit-requests-limit'] || '0'),
        remaining: parseInt(rateLimitHeaders['anthropic-ratelimit-requests-remaining'] || '0'),
        resetTime: rateLimitHeaders['anthropic-ratelimit-requests-reset'] || 'unknown',
      };

      // Try to get available models
      let models: string[] = [
        'claude-3-opus-20240229',
        'claude-3-sonnet-20240229',
        'claude-3-haiku-20240307',
        'claude-3-5-sonnet-20241022',
        'claude-3-5-haiku-20241022',
      ];

      // Check if billing is enabled by looking at response
      const billingEnabled = response.data && response.data.id ? true : false;

      return {
        valid: true,
        provider: 'anthropic',
        status: 'valid',
        message: 'API key is valid and active',
        latency,
        timestamp: new Date().toISOString(),
        details: {
          billingEnabled,
          models,
          rateLimitInfo,
        },
      };
    }

    return {
      valid: false,
      provider: 'anthropic',
      status: 'invalid',
      message: 'Unexpected response from Anthropic API',
      latency,
      timestamp: new Date().toISOString(),
    };

  } catch (error: any) {
    const latency = Date.now() - startTime;

    if (error.response) {
      const status = error.response.status;
      const errorData = error.response.data;

      if (status === 401) {
        return {
          valid: false,
          provider: 'anthropic',
          status: 'invalid',
          message: 'Invalid API key or authentication failed',
          latency,
          timestamp: new Date().toISOString(),
        };
      }

      if (status === 429) {
        return {
          valid: true,
          provider: 'anthropic',
          status: 'rate_limited',
          message: 'API key is valid but rate limited',
          latency,
          timestamp: new Date().toISOString(),
        };
      }

      if (status === 403) {
        return {
          valid: true,
          provider: 'anthropic',
          status: 'organization_restricted',
          message: 'API key is valid but has restrictions',
          latency,
          timestamp: new Date().toISOString(),
        };
      }

      if (status === 400 && errorData?.error?.type === 'invalid_request_error') {
        // If we get a 400 with billing error, key is valid but no billing
        if (errorData.error.message?.includes('credit') || errorData.error.message?.includes('billing')) {
          return {
            valid: true,
            provider: 'anthropic',
            status: 'valid',
            message: 'API key is valid but billing is not enabled',
            latency,
            timestamp: new Date().toISOString(),
            details: {
              billingEnabled: false,
            },
          };
        }
      }

      return {
        valid: false,
        provider: 'anthropic',
        status: 'invalid',
        message: `API error: ${errorData?.error?.message || 'Unknown error'}`,
        latency,
        timestamp: new Date().toISOString(),
      };
    }

    if (error.code === 'ECONNABORTED') {
      return {
        valid: false,
        provider: 'anthropic',
        status: 'invalid',
        message: 'Request timeout - API might be unreachable',
        latency,
        timestamp: new Date().toISOString(),
      };
    }

    return {
      valid: false,
      provider: 'anthropic',
      status: 'invalid',
      message: `Network error: ${error.message}`,
      latency,
      timestamp: new Date().toISOString(),
    };
  }
}
