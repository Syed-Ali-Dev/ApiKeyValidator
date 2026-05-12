import axios from 'axios';
import { ValidationResult } from '@/types/apiValidation';

export async function validateOpenAIKey(apiKey: string): Promise<ValidationResult> {
  const startTime = Date.now();

  try {
    const response = await axios.get('https://api.openai.com/v1/models', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
      timeout: 10000,
    });

    const latency = Date.now() - startTime;

    if (response.status === 200) {
      const models = response.data.data.map((model: any) => model.id);

      let billingEnabled = false;
      let organization = undefined;

      try {
        const orgResponse = await axios.get('https://api.openai.com/v1/organization', {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
          },
          timeout: 5000,
        });

        if (orgResponse.data) {
          organization = orgResponse.data.name || orgResponse.data.id;
        }
      } catch (orgError: any) {
        // Organization endpoint might not be accessible
      }

      try {
        const billingResponse = await axios.get('https://api.openai.com/v1/dashboard/billing/subscription', {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
          },
          timeout: 5000,
        });

        if (billingResponse.data && billingResponse.data.has_payment_method) {
          billingEnabled = true;
        }
      } catch (billingError: any) {
        // Billing endpoint might not be accessible with all key types
      }

      const rateLimitHeaders = response.headers;
      const rateLimitInfo = {
        limit: parseInt(rateLimitHeaders['x-ratelimit-limit-requests'] || '0'),
        remaining: parseInt(rateLimitHeaders['x-ratelimit-remaining-requests'] || '0'),
        resetTime: rateLimitHeaders['x-ratelimit-reset-requests'] || 'unknown',
      };

      return {
        valid: true,
        provider: 'openai',
        status: 'valid',
        message: 'API key is valid and active',
        latency,
        timestamp: new Date().toISOString(),
        details: {
          billingEnabled,
          models: models.slice(0, 10),
          organization,
          rateLimitInfo,
        },
      };
    }

    return {
      valid: false,
      provider: 'openai',
      status: 'invalid',
      message: 'Unexpected response from OpenAI API',
      latency,
      timestamp: new Date().toISOString(),
    };

  } catch (error: any) {
    const latency = Date.now() - startTime;

    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        return {
          valid: false,
          provider: 'openai',
          status: 'invalid',
          message: 'Invalid API key or authentication failed',
          latency,
          timestamp: new Date().toISOString(),
        };
      }

      if (status === 429) {
        return {
          valid: true,
          provider: 'openai',
          status: 'rate_limited',
          message: 'API key is valid but rate limited',
          latency,
          timestamp: new Date().toISOString(),
        };
      }

      if (status === 403) {
        return {
          valid: true,
          provider: 'openai',
          status: 'organization_restricted',
          message: 'API key is valid but has organization restrictions',
          latency,
          timestamp: new Date().toISOString(),
        };
      }

      return {
        valid: false,
        provider: 'openai',
        status: 'invalid',
        message: `API error: ${error.response.data?.error?.message || 'Unknown error'}`,
        latency,
        timestamp: new Date().toISOString(),
      };
    }

    if (error.code === 'ECONNABORTED') {
      return {
        valid: false,
        provider: 'openai',
        status: 'invalid',
        message: 'Request timeout - API might be unreachable',
        latency,
        timestamp: new Date().toISOString(),
      };
    }

    return {
      valid: false,
      provider: 'openai',
      status: 'invalid',
      message: `Network error: ${error.message}`,
      latency,
      timestamp: new Date().toISOString(),
    };
  }
}
