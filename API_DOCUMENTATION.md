# API Documentation

## Overview

The API Key Validator provides a REST API for validating OpenAI and Anthropic API keys. This document describes the available endpoints, request/response formats, and error handling.

## Base URL

```
Development: http://localhost:3000
Production: https://your-domain.com
```

---

## Endpoints

### Validate API Key

Validates an API key for the specified provider and returns detailed information.

**Endpoint:** `POST /api/validation`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**

```typescript
{
  apiKey: string;      // The API key to validate
  provider: 'openai' | 'anthropic';  // Provider type
}
```

**Example Request:**

```bash
curl -X POST http://localhost:3000/api/validation \
  -H "Content-Type: application/json" \
  -d '{
    "apiKey": "sk-proj-...",
    "provider": "openai"
  }'
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "valid": true,
    "provider": "openai",
    "status": "valid",
    "message": "API key is valid and active",
    "latency": 245,
    "timestamp": "2026-05-12T02:57:09.798Z",
    "details": {
      "billingEnabled": true,
      "models": [
        "gpt-4",
        "gpt-4-turbo",
        "gpt-3.5-turbo"
      ],
      "organization": "org-abc123",
      "rateLimitInfo": {
        "limit": 10000,
        "remaining": 9995,
        "resetTime": "2026-05-12T03:00:00.000Z"
      }
    }
  }
}
```

**Error Response (400 Bad Request):**

```json
{
  "success": false,
  "error": {
    "message": "Invalid OpenAI API key format. Must start with \"sk-\"",
    "code": "INVALID_FORMAT"
  }
}
```

**Error Response (500 Internal Server Error):**

```json
{
  "success": false,
  "error": {
    "message": "Internal server error during validation",
    "code": "INTERNAL_ERROR"
  }
}
```

---

## Response Types

### ValidationResponse

```typescript
interface ValidationResponse {
  success: boolean;
  data?: ValidationResult;
  error?: {
    message: string;
    code?: string;
  };
}
```

### ValidationResult

```typescript
interface ValidationResult {
  valid: boolean;
  provider: 'openai' | 'anthropic';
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
```

---

## Status Codes

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success - validation completed |
| 400 | Bad Request - invalid input |
| 500 | Internal Server Error |

### Validation Status Codes

| Status | Description |
|--------|-------------|
| `valid` | API key is active and working |
| `invalid` | API key is not recognized or malformed |
| `rate_limited` | API key is valid but currently rate limited |
| `expired` | API key has expired |
| `organization_restricted` | API key has organizational restrictions |

---

## Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Request body validation failed |
| `INVALID_FORMAT` | API key format is incorrect |
| `INTERNAL_ERROR` | Server error during validation |

---

## Provider-Specific Details

### OpenAI

**Key Format:** `sk-proj-...` or `sk-...`

**Validation Method:**
- Tests against `/v1/models` endpoint
- Checks billing via `/v1/dashboard/billing/subscription`
- Retrieves organization info from `/v1/organization`

**Response Details:**
```json
{
  "details": {
    "billingEnabled": true,
    "models": ["gpt-4", "gpt-3.5-turbo"],
    "organization": "org-abc123",
    "rateLimitInfo": {
      "limit": 10000,
      "remaining": 9995,
      "resetTime": "2026-05-12T03:00:00.000Z"
    }
  }
}
```

### Anthropic

**Key Format:** `sk-ant-...`

**Validation Method:**
- Tests with minimal message request to `/v1/messages`
- Uses Claude 3 Haiku for cost efficiency
- Detects billing status from response

**Response Details:**
```json
{
  "details": {
    "billingEnabled": true,
    "models": [
      "claude-3-opus-20240229",
      "claude-3-sonnet-20240229",
      "claude-3-haiku-20240307",
      "claude-3-5-sonnet-20241022",
      "claude-3-5-haiku-20241022"
    ],
    "rateLimitInfo": {
      "limit": 5000,
      "remaining": 4998,
      "resetTime": "2026-05-12T03:00:00.000Z"
    }
  }
}
```

---

## Rate Limiting

The API does not implement rate limiting by default. For production deployments, consider implementing rate limiting using:

- Vercel Edge Config
- Redis-based rate limiting
- API Gateway rate limits
- Nginx rate limiting

**Example with Upstash Redis:**

```typescript
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, "1 m"),
});

export async function POST(request: NextRequest) {
  const ip = request.ip ?? "127.0.0.1";
  const { success } = await ratelimit.limit(ip);
  
  if (!success) {
    return NextResponse.json(
      { success: false, error: { message: "Rate limit exceeded" } },
      { status: 429 }
    );
  }
  
  // ... rest of validation logic
}
```

---

## CORS Configuration

CORS is configured to allow all origins by default. For production, restrict to specific domains:

```typescript
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': 'https://your-domain.com',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
```

---

## Security Considerations

### API Key Handling

1. **Never log API keys** - Keys are not logged in the application
2. **Use HTTPS** - Always use HTTPS in production
3. **Client-side validation** - Keys are validated before sending to server
4. **No storage** - Keys are never stored in database or cache

### Request Validation

All requests are validated using Zod schema:

```typescript
const validationSchema = z.object({
  apiKey: z.string().min(1, 'API key is required'),
  provider: z.enum(['openai', 'anthropic']),
});
```

### Security Headers

The following security headers are automatically set:

- `Strict-Transport-Security`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `X-XSS-Protection`
- `Referrer-Policy`
- `Permissions-Policy`

---

## Examples

### JavaScript/TypeScript

```typescript
async function validateApiKey(apiKey: string, provider: 'openai' | 'anthropic') {
  const response = await fetch('http://localhost:3000/api/validation', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ apiKey, provider }),
  });

  const data = await response.json();
  
  if (data.success) {
    console.log('Validation result:', data.data);
  } else {
    console.error('Validation error:', data.error);
  }
  
  return data;
}

// Usage
validateApiKey('sk-proj-...', 'openai');
```

### Python

```python
import requests

def validate_api_key(api_key: str, provider: str):
    url = 'http://localhost:3000/api/validation'
    payload = {
        'apiKey': api_key,
        'provider': provider
    }
    
    response = requests.post(url, json=payload)
    data = response.json()
    
    if data['success']:
        print('Validation result:', data['data'])
    else:
        print('Validation error:', data['error'])
    
    return data

# Usage
validate_api_key('sk-proj-...', 'openai')
```

### cURL

```bash
# OpenAI validation
curl -X POST http://localhost:3000/api/validation \
  -H "Content-Type: application/json" \
  -d '{"apiKey":"sk-proj-...","provider":"openai"}'

# Anthropic validation
curl -X POST http://localhost:3000/api/validation \
  -H "Content-Type: application/json" \
  -d '{"apiKey":"sk-ant-...","provider":"anthropic"}'
```

---

## Testing

### Unit Tests

```typescript
import { POST } from '@/app/api/validation/route';

describe('API Validation Endpoint', () => {
  it('should validate OpenAI key format', async () => {
    const request = new Request('http://localhost:3000/api/validation', {
      method: 'POST',
      body: JSON.stringify({
        apiKey: 'invalid-key',
        provider: 'openai'
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(data.success).toBe(false);
    expect(data.error.code).toBe('INVALID_FORMAT');
  });
});
```

---

## Changelog

### v1.0.0 (2026-05-12)
- Initial release
- OpenAI key validation
- Anthropic key validation
- Billing status detection
- Rate limit information
- Model access detection

---

## Support

For API issues or questions:
- GitHub Issues: [repository-url]
- Documentation: [docs-url]

---

## License

MIT License - See LICENSE file for details
