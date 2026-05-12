# Architecture & Technical Specification

## System Overview

The API Key Validator is a full-stack web application built with Next.js 15, designed to validate API keys from OpenAI and Anthropic providers. The application follows a modern serverless architecture with client-side rendering for the UI and server-side API routes for validation logic.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         Client Layer                         │
│  ┌────────────────────────────────────────────────────────┐ │
│  │         ValidatorDashboard Component (React)           │ │
│  │  - Provider Selection                                  │ │
│  │  - API Key Input (masked)                             │ │
│  │  - Validation Trigger                                 │ │
│  │  - Results Display                                    │ │
│  │  - Export Functionality                               │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS POST /api/validation
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Route Layer                         │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           /api/validation/route.ts                     │ │
│  │  - Request Validation (Zod)                           │ │
│  │  - Format Validation                                  │ │
│  │  - Provider Routing                                   │ │
│  │  - Error Handling                                     │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                ┌───────────┴───────────┐
                │                       │
                ▼                       ▼
┌──────────────────────────┐  ┌──────────────────────────┐
│   OpenAI Validator       │  │  Anthropic Validator     │
│  (lib/validators/        │  │  (lib/validators/        │
│   openai.ts)             │  │   anthropic.ts)          │
│                          │  │                          │
│  - GET /v1/models        │  │  - POST /v1/messages     │
│  - GET /v1/organization  │  │  - Minimal request       │
│  - GET /v1/billing       │  │  - Billing detection     │
│  - Rate limit parsing    │  │  - Rate limit parsing    │
└──────────────────────────┘  └──────────────────────────┘
                │                       │
                ▼                       ▼
┌──────────────────────────┐  ┌──────────────────────────┐
│   OpenAI API             │  │   Anthropic API          │
│   api.openai.com         │  │   api.anthropic.com      │
└──────────────────────────┘  └──────────────────────────┘
```

---

## Technology Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **State Management**: React Hooks (useState)
- **HTTP Client**: Fetch API

### Backend
- **Runtime**: Node.js 18+
- **API Framework**: Next.js API Routes
- **Validation**: Zod
- **HTTP Client**: Axios
- **Type Safety**: TypeScript

### Development Tools
- **Package Manager**: npm
- **Linting**: ESLint
- **Code Formatting**: Prettier (recommended)
- **Version Control**: Git

---

## Project Structure

```
api-key-validator/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   └── validation/
│   │       └── route.ts          # Main validation endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with metadata
│   └── page.tsx                  # Home page (imports dashboard)
│
├── src/                          # Source code
│   ├── components/               # React components
│   │   └── ValidatorDashboard.tsx # Main UI component
│   │
│   ├── lib/                      # Business logic
│   │   └── validators/           # Provider-specific validators
│   │       ├── openai.ts         # OpenAI validation logic
│   │       └── anthropic.ts      # Anthropic validation logic
│   │
│   ├── types/                    # TypeScript definitions
│   │   └── apiValidation.ts      # Shared types
│   │
│   └── utils/                    # Utility functions (future)
│
├── public/                       # Static assets
│   ├── favicon.ico
│   └── ...
│
├── node_modules/                 # Dependencies
│
├── .next/                        # Build output (gitignored)
│
├── .git/                         # Git repository
│
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore rules
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies & scripts
├── README.md                     # Project documentation
├── DEPLOYMENT.md                 # Deployment guide
└── API_DOCUMENTATION.md          # API reference
```

---

## Data Flow

### 1. User Input Flow

```
User enters API key
    ↓
Client-side validation (format check)
    ↓
POST request to /api/validation
    ↓
Server-side validation (Zod schema)
    ↓
Provider-specific validator
    ↓
External API call
    ↓
Response parsing
    ↓
Return structured result
    ↓
Display in UI
```

### 2. Validation Request Flow

```typescript
// Client → Server
{
  apiKey: "sk-proj-...",
  provider: "openai"
}

// Server → External API
GET https://api.openai.com/v1/models
Headers: { Authorization: "Bearer sk-proj-..." }

// External API → Server
{
  data: [{ id: "gpt-4" }, ...],
  headers: { "x-ratelimit-limit": "10000", ... }
}

// Server → Client
{
  success: true,
  data: {
    valid: true,
    status: "valid",
    latency: 245,
    details: { ... }
  }
}
```

---

## Component Architecture

### ValidatorDashboard Component

**Responsibilities:**
- User interface rendering
- Form state management
- API communication
- Result display
- Export functionality

**State Management:**
```typescript
const [apiKey, setApiKey] = useState<string>('');
const [provider, setProvider] = useState<Provider>('openai');
const [loading, setLoading] = useState<boolean>(false);
const [result, setResult] = useState<ValidationResult | null>(null);
const [error, setError] = useState<string | null>(null);
```

**Key Functions:**
- `handleValidate()` - Triggers validation
- `handleExport()` - Exports results as JSON
- `getStatusColor()` - Returns color based on status
- `getStatusBadge()` - Returns styled badge component

---

## API Design

### Endpoint: POST /api/validation

**Input Validation:**
```typescript
const validationSchema = z.object({
  apiKey: z.string().min(1),
  provider: z.enum(['openai', 'anthropic']),
});
```

**Format Validation:**
- OpenAI: Must start with `sk-`
- Anthropic: Must start with `sk-ant-`

**Error Handling:**
- 400: Invalid input or format
- 500: Internal server error
- Network errors: Timeout, connection issues

---

## Validation Logic

### OpenAI Validator

**Strategy:**
1. Call `/v1/models` endpoint (lightweight, always accessible)
2. Parse response for available models
3. Attempt `/v1/organization` for org details (optional)
4. Attempt `/v1/dashboard/billing/subscription` for billing (optional)
5. Extract rate limit headers
6. Return structured result

**Error Mapping:**
- 401 → Invalid key
- 429 → Rate limited
- 403 → Organization restricted

### Anthropic Validator

**Strategy:**
1. Send minimal message request to `/v1/messages`
2. Use Claude 3 Haiku (cheapest model)
3. Request only 1 token (minimal cost)
4. Parse response for billing status
5. Extract rate limit headers
6. Return structured result

**Error Mapping:**
- 401 → Invalid key
- 429 → Rate limited
- 403 → Restricted
- 400 with billing error → Valid but no billing

---

## Security Architecture

### Input Security
- Zod schema validation
- Format validation (regex patterns)
- Length limits
- Type checking

### Transport Security
- HTTPS enforced in production
- Secure headers (HSTS, CSP, etc.)
- CORS configuration
- No API key logging

### Data Security
- Keys never stored
- Keys never logged
- No database persistence
- Memory-only processing

### HTTP Security Headers

```typescript
{
  'Strict-Transport-Security': 'max-age=63072000',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
}
```

---

## Performance Considerations

### Frontend Optimization
- React 19 with automatic batching
- Minimal re-renders
- Lazy loading (future enhancement)
- Code splitting (automatic with Next.js)

### Backend Optimization
- Serverless functions (fast cold starts)
- Minimal dependencies
- Efficient error handling
- Timeout configuration (10-15s)

### Network Optimization
- Single API call per validation
- Parallel requests for additional data
- Axios timeout configuration
- Response compression

---

## Error Handling Strategy

### Client-Side Errors
```typescript
try {
  const response = await fetch('/api/validation', { ... });
  const data = await response.json();
  
  if (data.success) {
    setResult(data.data);
  } else {
    setError(data.error.message);
  }
} catch (err) {
  setError('Network error: ' + err.message);
}
```

### Server-Side Errors
```typescript
try {
  // Validation logic
} catch (error) {
  if (error.response?.status === 401) {
    return { valid: false, status: 'invalid', ... };
  }
  // ... other error cases
}
```

---

## Type System

### Core Types

```typescript
type Provider = 'openai' | 'anthropic';

type ValidationStatus = 
  | 'valid' 
  | 'invalid' 
  | 'rate_limited' 
  | 'expired' 
  | 'organization_restricted';

interface ValidationResult {
  valid: boolean;
  provider: Provider;
  status: ValidationStatus;
  message: string;
  latency: number;
  timestamp: string;
  details?: ValidationDetails;
}

interface ValidationDetails {
  billingEnabled?: boolean;
  models?: string[];
  organization?: string;
  rateLimitInfo?: RateLimitInfo;
}
```

---

## Scalability Considerations

### Current Architecture
- Serverless (auto-scaling)
- Stateless (no session management)
- No database (no bottleneck)

### Future Enhancements
- Add Redis for caching
- Implement rate limiting per IP
- Add database for audit logs
- Queue system for batch validation

---

## Testing Strategy

### Unit Tests (Future)
- Validator functions
- Type validation
- Error handling

### Integration Tests (Future)
- API endpoint testing
- Mock external API calls
- Error scenarios

### E2E Tests (Future)
- Full user flow
- UI interactions
- Export functionality

---

## Monitoring & Observability

### Recommended Metrics
- Validation success rate
- Average latency
- Error rate by provider
- API endpoint usage

### Logging Strategy
- Request/response logging (without keys)
- Error logging with context
- Performance metrics
- User actions (anonymized)

---

## Deployment Architecture

### Vercel (Recommended)
```
User → Vercel Edge Network → Next.js App → External APIs
```

### Self-Hosted
```
User → Nginx → Node.js → External APIs
```

---

## Future Enhancements

### Phase 2
- Batch validation
- Historical tracking
- User accounts
- API key management

### Phase 3
- Team collaboration
- Webhooks
- Advanced analytics
- Custom alerts

### Phase 4
- Mobile app
- Browser extension
- CLI tool
- API marketplace integration

---

## Dependencies

### Production Dependencies
```json
{
  "next": "^15.2.6",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "axios": "^1.7.9",
  "zod": "^3.24.1"
}
```

### Development Dependencies
```json
{
  "@types/node": "^22.10.5",
  "@types/react": "^19.0.6",
  "@types/react-dom": "^19.0.2",
  "typescript": "^5.7.3",
  "tailwindcss": "^3.4.17",
  "eslint": "^9.18.0"
}
```

---

## Configuration Files

### next.config.ts
- Security headers
- Build optimization
- Environment variables

### tailwind.config.ts
- Design system
- Color palette
- Responsive breakpoints

### tsconfig.json
- TypeScript strict mode
- Path aliases (@/*)
- Module resolution

---

## Conclusion

This architecture provides a solid foundation for a production-ready API key validation tool. The design prioritizes security, performance, and developer experience while maintaining simplicity and scalability.
