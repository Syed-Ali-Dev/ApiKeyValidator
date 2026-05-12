export type Provider = 'openai' | 'anthropic';

export interface ValidationResult {
  valid: boolean;
  provider: Provider;
  status: 'valid' | 'invalid' | 'rate_limited' | 'expired' | 'organization_restricted';
  message: string;
  latency: number;
  timestamp: string;
  details?: {
    billingEnabled?: boolean;
    models?: string[];
    organization?: string;
    userId?: string;
    email?: string;
    rateLimitInfo?: {
      limit: number;
      remaining: number;
      resetTime: string;
    };
  };
}

export interface ValidationRequest {
  apiKey: string;
  provider: Provider;
}

export interface ValidationResponse {
  success: boolean;
  data?: ValidationResult;
  error?: {
    message: string;
    code?: string;
  };
}
