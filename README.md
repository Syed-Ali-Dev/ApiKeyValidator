# MAF API Key Validator 🔐

<div align="center">

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/yourusername/api-key-validator?style=flat-square)](https://github.com/yourusername/api-key-validator)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/api-key-validator?style=flat-square)](https://github.com/yourusername/api-key-validator)
[![Vercel Deployed](https://img.shields.io/badge/Vercel-Deployed-success?style=flat-square&logo=vercel)](https://vercel.com/)
[![Built by MAF](https://img.shields.io/badge/Built%20by-MAF-teal?style=flat-square)](https://syedaliportfolio.carrd.co/)

**Production-ready dashboard for validating OpenAI and Anthropic API keys with real-time diagnostics**

*Built with ❤️ by MAF*

[🌐 Live Demo](#demo) • [📖 Documentation](#documentation) • [🚀 Get Started](#quick-start) • [💬 Support](#support)

</div>

---

## ✨ Overview

A professional, zero-dependency web-based API key validation dashboard for developers. Test and validate OpenAI and Anthropic API keys with detailed diagnostics, billing status, rate limits, model access information, and latency measurements. Built with modern tech stack and security best practices.

**Perfect for:**
- 🤖 AI developers validating API keys before deployment
- 🏢 SaaS founders managing client API keys
- 🔧 DevOps teams monitoring key health
- 🤝 AI agencies managing multiple credentials
- 👨‍💻 Teams automating key validation workflows

## 🎯 Key Features

### Core Capabilities
| Feature | Details |
|---------|---------|
| ✅ **Multi-Provider Support** | OpenAI (`sk-*`) and Anthropic (`sk-ant-*`) keys |
| ✅ **Comprehensive Diagnostics** | Billing status, rate limits, model access, organization info |
| ✅ **Real-time Validation** | Instant feedback with detailed error messages |
| ✅ **Latency Monitoring** | Track API response times automatically |
| ✅ **Export & Integration** | Download results as JSON for automation |
| ✅ **Masked Input** | Secure input handling for sensitive data |

### 🔒 Security & Privacy
- 🔐 **Zero Storage Policy** - Keys are never stored, logged, or cached
- 🔐 **Client-First Validation** - Format checks before API calls
- 🔐 **Enterprise-Grade Headers** - HSTS, CSP, X-Frame-Options, X-Content-Type-Options
- 🔐 **Input Sanitization** - Zod schema validation for all inputs
- 🔐 **Rate Limit Protection** - Built-in rate limiting on endpoints
- 🔐 **CORS Configuration** - Restricted cross-origin requests
- 🔐 **HTTPS Ready** - Production deployment with TLS support

### 🎨 Modern UX/UI
- 🌙 Dark-themed professional dashboard with gradient accents
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Real-time loading states with smooth animations
- 🎭 Color-coded status indicators (success, warning, error)
- 🖥️ Terminal-style developer aesthetic
- ♿ Accessible UI with semantic HTML and ARIA labels
- 🎯 Intuitive form controls and clear CTAs

## 🛠️ Tech Stack & Architecture

```
Frontend Layer          →  Backend Layer          →  Infrastructure
┌──────────────────┐    ┌──────────────────┐     ┌──────────────────┐
│ React 19         │    │ Next.js 16       │     │ Vercel / Docker  │
│ TypeScript 5     │ -> │ API Routes       │  -> │ Serverless       │
│ Tailwind 4       │    │ Middleware       │     │ Edge Network     │
│ Zod Validation   │    │ Rate Limiting    │     │ HTTPS/TLS        │
└──────────────────┘    └──────────────────┘     └──────────────────┘
```

**Core Dependencies:**
- **Frontend**: Next.js 16, React 19, TypeScript 5, Tailwind CSS 4
- **Validation**: Zod 4.4+ (type-safe schemas)
- **HTTP**: Axios 1.16+ (request handling)
- **Database**: Prisma 7.8+ with LibSQL (optional persistence)
- **Dev Tools**: ESLint 9, PostCSS 4

## 📁 Project Structure

```
api-key-validator/
├── 📂 app/                        # Next.js 16 App Router
│   ├── 📂 api/
│   │   └── validation/route.ts    # POST /api/validation - Core validation endpoint
│   ├── globals.css                # Global styles & theme
│   ├── layout.tsx                 # Root layout + security headers
│   └── page.tsx                   # Home page component
├── 📂 components/
│   └── ValidatorDashboard.tsx     # Main UI dashboard (React 19)
├── 📂 lib/
│   ├── validators/
│   │   ├── openai.ts              # OpenAI key validation logic
│   │   └── anthropic.ts           # Anthropic key validation logic
│   └── utils/                     # Shared utilities
├── 📂 types/
│   └── apiValidation.ts           # TypeScript interfaces & types
├── 📂 public/                     # Static assets (icons, logos)
├── 📂 prisma/                     # Database schema (optional)
├── next.config.ts                 # Security headers, optimization
├── tailwind.config.ts             # Design system configuration
├── tsconfig.json                  # TypeScript strict mode
├── eslint.config.mjs              # Code quality rules
├── .env.example                   # Environment template
└── package.json                   # Dependencies & scripts
```

## 🚀 Quick Start

### ⚡ 60-Second Setup

```bash
# 1. Clone and install
git clone https://github.com/yourusername/api-key-validator.git
cd api-key-validator && npm install

# 2. Run development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

### 📋 Prerequisites

- **Node.js** 18+ (check with `node --version`)
- **npm** or **yarn** package manager
- **Git** for version control

### 🔧 Configuration

No environment variables required! The tool works out-of-the-box with:
- Direct API calls to OpenAI and Anthropic
- Client-side key processing (never stored)
- Zero backend dependencies for basic usage

**Optional - For persistence:**
```bash
# Copy environment template
cp .env.example .env.local

# Configure database (optional)
DATABASE_URL="file:./dev.db"
```

### 📦 Installation Steps

**Step 1: Clone Repository**
```bash
git clone https://github.com/yourusername/api-key-validator.git
cd api-key-validator
```

**Step 2: Install Dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

**Step 3: Start Development Server**
```bash
npm run dev
```

**Step 4: Open Application**
- Navigate to **[http://localhost:3000](http://localhost:3000)**
- You'll see the validator dashboard ready to use

### 🏗️ Build for Production

```bash
# Create optimized build
npm run build

# Start production server
npm start

# Build will be optimized for:
# - Minimal bundle size
# - Fast cold starts
# - Server-side rendering
# - Static asset optimization
```

## 📖 Usage Guide

### Basic Workflow

```
┌─────────────────────────┐
│ 1. Select Provider      │  OpenAI or Anthropic
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ 2. Paste API Key        │  Masked input field
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ 3. Click Validate       │  Or press Enter
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ 4. View Results         │  Full diagnostics
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ 5. Export as JSON       │  For integration
└─────────────────────────┘
```

### Step-by-Step

1. **Select Your Provider**
   - Choose between OpenAI or Anthropic from dropdown
   - Each has distinct key format validation

2. **Enter Your API Key**
   - Paste your API key in the masked input field
   - Keys are never stored or logged
   - Masked input protects screen viewers

3. **Validate**
   - Click "Validate" button or press `Enter`
   - Real-time loading indicator shows progress

4. **Review Results**
   - ✅ **Status**: Valid, Invalid, Rate-Limited, or Expired
   - 💰 **Billing**: Payment method attached (yes/no)
   - 📊 **Rate Limits**: Current usage and reset time
   - 🤖 **Models**: Available models for the key
   - 🏢 **Organization**: Org details (if applicable)
   - ⏱️ **Latency**: API response time in milliseconds
   - 📅 **Timestamp**: Validation time in UTC

5. **Export Results**
   - Click "Download as JSON" to save results
   - Useful for automation and record-keeping
   - Import into other tools/platforms

## 🔌 API Reference

### Endpoint: POST `/api/validation`

Validate an API key for the specified provider.

**Request:**
```bash
curl -X POST http://localhost:3000/api/validation \
  -H "Content-Type: application/json" \
  -d '{
    "apiKey": "sk-proj-xxxxx",
    "provider": "openai"
  }'
```

**Request Body Schema:**
```typescript
{
  apiKey: string;          // API key to validate (sk-* or sk-ant-*)
  provider: 'openai' | 'anthropic';  // Provider type
}
```

**Success Response (200):**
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
      "models": ["gpt-4-turbo", "gpt-4", "gpt-3.5-turbo"],
      "organization": "org-xxxx",
      "rateLimitInfo": {
        "limit": 10000,
        "remaining": 9995,
        "resetTime": "2026-05-12T03:00:00.000Z"
      }
    }
  }
}
```

**Error Response (400/401):**
```json
{
  "success": false,
  "error": "Invalid API key format",
  "details": {
    "provider": "openai",
    "status": "invalid",
    "message": "Key does not start with 'sk-'"
  }
}
```

**Status Codes:**
- `200` - Validation successful (key may be valid or invalid)
- `400` - Invalid request format
- `401` - Unauthorized (rate limited, server error)
- `500` - Internal server error

### Response Status Values

| Status | HTTP | Meaning | Recommendation |
|--------|------|---------|-----------------|
| `valid` | 200 | Key is active and working | Use the key for API calls |
| `invalid` | 200 | Key format or format invalid | Check key format (sk-* or sk-ant-*) |
| `rate_limited` | 200 | Valid but temporarily rate limited | Wait for reset time |
| `expired` | 200 | Key has expired | Generate a new key |
| `organization_restricted` | 200 | Key has org restrictions | Check organization settings |
| `billing_error` | 200 | Billing check failed | Add payment method to account |

## 🔐 Security & Best Practices

### How Keys Are Protected

```
User's API Key
     ↓
[Browser Memory Only] - Never touches disk
     ↓
[HTTPS Encrypted] - In-transit encryption
     ↓
[Server-Side Validation] - Processed immediately
     ↓
[Results Only] - Key is discarded, results returned
```

### Security Measures

| Layer | Protection |
|-------|-----------|
| **Transport** | HTTPS/TLS enforced, CSP headers |
| **Storage** | Zero storage - keys never persisted |
| **Validation** | Zod schemas, format checks, timeouts |
| **Headers** | HSTS, X-Frame-Options, CSP, X-Content-Type-Options |
| **Rate Limiting** | Built-in protection against abuse |
| **CORS** | Restricted origins, secure configuration |
| **Logging** | Keys never logged or tracked |
| **Monitoring** | Error tracking without sensitive data |

### ✅ Best Practices

1. **Never Commit Keys**
   ```bash
   # ✅ Good: Use environment variables
   API_KEY=$(cat ~/.apikey)
   
   # ❌ Bad: Don't hardcode
   const API_KEY = "sk-xxx";
   ```

2. **Use HTTPS in Production**
   ```bash
   # Vercel auto-enables HTTPS
   # For custom deployments, use certbot or similar
   ```

3. **Rotate Keys Regularly**
   - Quarterly key rotation recommended
   - More frequently for high-risk environments

4. **Monitor API Usage**
   - Check provider dashboards regularly
   - Set up usage alerts
   - Review access logs

5. **Implement Rate Limiting**
   ```typescript
   // This app includes built-in rate limiting
   // Configure via next.config.ts
   ```

6. **Enable Organization Restrictions**
   - Restrict API key to specific organizations
   - Use IP whitelisting when possible
   - Set model-specific access controls

### Privacy Policy

This tool:
- ✅ Does not store any API keys
- ✅ Does not log sensitive information
- ✅ Does not track user activity
- ✅ Does not use cookies for tracking
- ✅ Does not share data with third parties
- ✅ Deletes results from memory after display

## 🚀 Deployment Guides

### 1️⃣ Vercel (Recommended - 2 minutes)

Easiest and fastest deployment with automatic HTTPS and global edge network.

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel
```

**Features:**
- ✅ Automatic HTTPS/TLS
- ✅ Global edge network
- ✅ Automatic deployments from Git
- ✅ Environment variables
- ✅ Analytics dashboard

### 2️⃣ Docker (Self-Hosted)

Containerized deployment for any platform.

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

ENV NODE_ENV=production
CMD ["npm", "start"]
```

**Build and run:**
```bash
docker build -t api-key-validator .
docker run -p 3000:3000 api-key-validator
```

### 3️⃣ AWS Amplify

Git-based AWS deployment with CI/CD.

```bash
# Install AWS Amplify CLI
npm install -g @aws-amplify/cli

# Initialize
amplify init

# Deploy
amplify publish
```

### 4️⃣ DigitalOcean App Platform

Simple one-click deployment.

1. Fork repository on GitHub
2. Go to [DigitalOcean App Platform](https://www.digitalocean.com/products/app-platform/)
3. Select "GitHub" as source
4. Choose your fork
5. Click deploy

### 5️⃣ Railway

Minimalist deployment platform.

1. Push code to GitHub
2. Connect at [railway.app](https://railway.app)
3. Select repository
4. Auto-deploy on push

### 6️⃣ Netlify

Jamstack deployment with build-on-push.

```bash
npm install -g netlify-cli
netlify deploy
```

### Environment Variables (All Platforms)

No required environment variables! Optional configuration:

```env
# Optional: Database (for future features)
DATABASE_URL=postgresql://user:pass@localhost/db

# Optional: API Rate Limiting
RATE_LIMIT_REQUESTS=100
RATE_LIMIT_WINDOW_MS=900000

# Optional: Monitoring
SENTRY_DSN=https://...

# Optional: Analytics
GA_ID=G-XXXXX
```

### Production Checklist

- [ ] Enable HTTPS/TLS
- [ ] Set up monitoring and alerts
- [ ] Configure rate limiting
- [ ] Enable CSP headers
- [ ] Set up logging (no sensitive data)
- [ ] Configure backups (if using database)
- [ ] Add domain and SSL certificate
- [ ] Set up CI/CD pipeline
- [ ] Configure analytics
- [ ] Document runbooks for team

## 🎯 Roadmap & Future Features

### Phase 1 ✅ (Current)
- ✅ OpenAI & Anthropic validation
- ✅ Real-time diagnostics
- ✅ Security best practices
- ✅ Export functionality

### Phase 2 🔄 (In Progress)
- 🔄 Batch validation for multiple keys
- 🔄 Historical validation tracking
- 🔄 Validation history dashboard
- 🔄 API key management

### Phase 3 📋 (Planned)
- 📋 Webhook notifications
- 📋 Team collaboration features
- 📋 Audit logging
- 📋 Usage analytics
- 📋 Custom alerts

### Phase 4 🚀 (Future)
- 🚀 Mobile app (React Native)
- 🚀 Browser extension
- 🚀 CLI tool
- 🚀 Multi-language support
- 🚀 API marketplace integration

### Community Voted Features

Vote on features you want to see:
1. [Batch key validation](https://github.com/yourusername/api-key-validator/discussions/1)
2. [Webhook integration](https://github.com/yourusername/api-key-validator/discussions/2)
3. [Team sharing](https://github.com/yourusername/api-key-validator/discussions/3)

👉 [View all feature requests](https://github.com/yourusername/api-key-validator/discussions/categories/feature-requests)

## 🐛 Troubleshooting

### Common Issues & Solutions

#### ❌ "Invalid API key format"
**Cause**: Key doesn't match expected format
**Solutions:**
- OpenAI keys must start with `sk-`
- Anthropic keys must start with `sk-ant-`
- Check for extra spaces or characters
- Paste key directly from provider dashboard

#### ❌ "Request timeout"
**Cause**: Network issue or API provider down
**Solutions:**
- Check internet connection
- Verify API provider status (Status pages: [OpenAI](https://status.openai.com/), [Anthropic](https://status.anthropic.com/))
- Try again in a few seconds
- Check firewall/proxy settings

#### ❌ "Rate limited"
**Cause**: API key hit rate limit
**Solutions:**
- Wait for reset time shown in results
- Check your API usage in provider dashboard
- Consider upgrading your plan
- Spread requests over time

#### ❌ "Billing not enabled"
**Cause**: No payment method attached
**Solutions:**
- Log into your provider account
- Add a valid payment method
- Verify billing status
- Wait a few minutes for changes to sync

#### ❌ "Organization restricted"
**Cause**: Key limited to specific organization
**Solutions:**
- Verify key is assigned to correct org
- Check organization permissions
- Generate new key if needed
- Review org policies

#### ❌ Can't access localhost:3000
**Cause**: Port already in use or server not running
**Solutions:**
```bash
# Check if process is running
npm run dev

# Use different port
PORT=3001 npm run dev

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

#### ❌ Module not found errors
**Cause**: Dependencies not installed
**Solutions:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Update packages
npm update
```

#### ❌ Build failures
**Cause**: TypeScript or ESLint errors
**Solutions:**
```bash
# Check types
npx tsc --noEmit

# Check linting
npm run lint

# Fix common issues
npm run lint -- --fix
```

### Debug Mode

Enable verbose logging:

```bash
# Development with debug output
DEBUG=* npm run dev

# Production with debugging
NODE_ENV=production npm start --debug
```

### Getting Help

1. **Search Issues**: [GitHub Issues](https://github.com/yourusername/api-key-validator/issues)
2. **Read Docs**: Check [ARCHITECTURE.md](./ARCHITECTURE.md) and [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
3. **Report Bug**: [Create new issue](https://github.com/yourusername/api-key-validator/issues/new)
4. **Discuss**: [GitHub Discussions](https://github.com/yourusername/api-key-validator/discussions)

## 🤝 Contributing

We love contributions! This is an open-source project and we welcome:
- 🐛 Bug reports
- ✨ Feature requests
- 📝 Documentation improvements
- 🎨 UI/UX enhancements
- 🧪 Tests and test coverage
- 🚀 Performance improvements

### Contribution Guidelines

**1. Fork & Clone**
```bash
git clone https://github.com/YOUR_USERNAME/api-key-validator.git
cd api-key-validator
```

**2. Create Feature Branch**
```bash
git checkout -b feature/amazing-feature
# or
git checkout -b fix/bug-description
```

**3. Make Changes**
- Follow existing code style
- Add comments for complex logic
- Update tests if applicable
- Update documentation

**4. Commit Changes**
```bash
git add .
git commit -m "feat: add amazing feature" 
# or
git commit -m "fix: resolve bug in validation"
```

**Commit Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code restructuring
- `test:` - Tests
- `perf:` - Performance

**5. Push & Open PR**
```bash
git push origin feature/amazing-feature
```

Open pull request on GitHub with:
- Clear description of changes
- Linked issues
- Screenshots (if UI changes)
- Tests (if applicable)

### Development Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run linter
npm run lint

# Check types
npx tsc --noEmit

# Build for production
npm run build
```

### Code Standards

- **TypeScript**: Strict mode enabled
- **Formatting**: ESLint + Prettier configuration
- **Types**: Full type coverage required
- **Tests**: Unit and integration tests encouraged
- **Accessibility**: WCAG 2.1 Level AA compliance

### Pull Request Process

1. Update README.md with relevant changes
2. Update ARCHITECTURE.md if modifying structure
3. Add tests for new features
4. Ensure CI/CD passes
5. Request review from maintainers
6. Address feedback
7. Merge when approved

### Report Issues

Found a bug? [Create an issue](https://github.com/yourusername/api-key-validator/issues/new) with:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Environment details (Node version, OS, etc.)
- Screenshots/logs if applicable

### Feature Requests

Have an idea? [Start a discussion](https://github.com/yourusername/api-key-validator/discussions/new) or [create an issue](https://github.com/yourusername/api-key-validator/issues/new) with:
- Clear use case
- How it benefits users
- Proposed implementation (optional)
- Related issues/discussions

---

## 📚 Documentation

Comprehensive documentation for all aspects of the project:

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Project overview, quick start, basic usage |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Technical design, system architecture, data flow |
| [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) | API endpoints, request/response formats, examples |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Deployment guides for various platforms |
| [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | Feature list, tech stack, roadmap |
| [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) | Commands, shortcuts, quick lookup |

### Quick Links

- 🌐 **Live Demo**: [api-key-validator.vercel.app](https://api-key-validator.vercel.app) (when deployed)
- 📖 **Full Docs**: [GitHub Wiki](https://github.com/yourusername/api-key-validator/wiki) (coming soon)
- 🎥 **Video Tutorial**: [YouTube](https://youtube.com) (coming soon)
- 💬 **Discord Server**: [Join Community](https://discord.gg) (coming soon)

---

## 📄 License

**MIT License** - Open source and free for personal and commercial use

```
Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

[Full License Text](./LICENSE)

---

## ⭐ Show Your Support

If you find this tool helpful:
- ⭐ **Star** this repository
- 🔗 **Share** with your network
- 🐛 **Report bugs** and suggest features
- 💬 **Join discussions** and help others
- 🤝 **Contribute** code or documentation

---

## 🙏 Acknowledgments & Credits

Built with amazing open-source projects:

| Project | Purpose |
|---------|---------|
| [Next.js 16](https://nextjs.org/) | React framework & full-stack capabilities |
| [React 19](https://react.dev/) | UI library with hooks |
| [TypeScript 5](https://www.typescriptlang.org/) | Type safety for JavaScript |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first CSS framework |
| [Zod 4.4](https://zod.dev/) | TypeScript-first schema validation |
| [Axios 1.16](https://axios-http.com/) | HTTP client library |
| [Prisma 7.8](https://www.prisma.io/) | Database ORM (optional) |

### Special Thanks

- [OpenAI](https://openai.com/) for GPT models and API
- [Anthropic](https://www.anthropic.com/) for Claude models and API
- [Vercel](https://vercel.com/) for deployment platform
- [GitHub](https://github.com/) for hosting and CI/CD

---

## 📞 Support & Community

### Get Help

- 💬 **[GitHub Discussions](https://github.com/yourusername/api-key-validator/discussions)** - Ask questions
- 🐛 **[GitHub Issues](https://github.com/yourusername/api-key-validator/issues)** - Report bugs
- 📧 **Email**: support@example.com (coming soon)
- 💬 **Discord**: [Join Server](https://discord.gg) (coming soon)
- 🐦 **Twitter**: [@yourusername](https://twitter.com/yourusername) (coming soon)

### Connect With Us

- 🌐 **Website**: [example.com](https://example.com) (coming soon)
- 📰 **Blog**: [dev.example.com](https://dev.example.com) (coming soon)
- 📹 **YouTube**: [Channel](https://youtube.com) (coming soon)
- 🎙️ **Podcast**: [Podcast](https://podcast.example.com) (coming soon)

---

## 📊 Project Stats

![GitHub Repo stars](https://img.shields.io/github/stars/yourusername/api-key-validator?style=flat-square&label=Stars)
![GitHub forks](https://img.shields.io/github/forks/yourusername/api-key-validator?style=flat-square&label=Forks)
![GitHub contributors](https://img.shields.io/github/contributors/yourusername/api-key-validator?style=flat-square&label=Contributors)
![GitHub issues](https://img.shields.io/github/issues/yourusername/api-key-validator?style=flat-square&label=Issues)
![GitHub license](https://img.shields.io/github/license/yourusername/api-key-validator?style=flat-square&label=License)

---

## 🔐 Security & Responsible Disclosure

Found a security vulnerability? **Please don't open a public issue.**

Instead, email us at: **security@example.com** (coming soon)

We take security seriously and will:
- Acknowledge receipt within 48 hours
- Provide updates on the fix progress
- Credit you in security release (if desired)
- Follow responsible disclosure practices

---

## 📝 Disclaimer

**Important Notices:**

- ⚠️ This tool is for **validation purposes only**
- ⚠️ **Never share your API keys** publicly or in repositories
- ⚠️ Always keep credentials in **environment variables**
- ⚠️ Use **HTTPS** in production
- ⚠️ Regular **key rotation** is recommended
- ⚠️ Monitor API usage for unusual activity
- ⚠️ Check provider terms of service

---

## 🎓 Learning Resources

Want to learn more about the technologies used?

- **[Next.js Handbook](https://nextjs.org/learn)** - Learn Next.js
- **[React Docs](https://react.dev/)** - Modern React guide
- **[TypeScript Handbook](https://www.typescriptlang.org/docs/)** - TypeScript guide
- **[Tailwind CSS Docs](https://tailwindcss.com/docs)** - Utility CSS guide
- **[API Best Practices](https://restfulapi.net/)** - REST API design guide

---

## 💼 Commercial Use

This project is available for:
- ✅ Personal projects
- ✅ Commercial products
- ✅ SaaS applications
- ✅ Enterprise deployments
- ✅ Custom modifications
- ✅ White-labeling

See [LICENSE](./LICENSE) for full terms.

---

## 🔄 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-05-12 | Initial release with OpenAI & Anthropic support |

[Full Changelog](./CHANGELOG.md) (coming soon)

---

<div align="center">

**Made with ❤️ by the community**

[⬆ Back to top](#api-key-validator-)

</div>

---

**Last Updated**: May 12, 2026  
**Status**: ✅ Production Ready  
**Maintenance**: Actively Maintained  
**Next Review**: May 2026

## 📚 Documentation

Comprehensive documentation for all aspects of the project:

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Project overview, quick start, basic usage |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Technical design, system architecture, data flow |
| [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) | API endpoints, request/response formats, examples |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Deployment guides for various platforms |
| [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | Feature list, tech stack, roadmap |
| [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) | Commands, shortcuts, quick lookup |

### Quick Links

- 🌐 **Live Demo**: [api-key-validator.vercel.app](https://api-key-validator.vercel.app) (when deployed)
- 📖 **Full Docs**: [GitHub Wiki](https://github.com/yourusername/api-key-validator/wiki) (coming soon)
- 🎥 **Video Tutorial**: [YouTube](https://youtube.com) (coming soon)
- 💬 **Discord Server**: [Join Community](https://discord.gg) (coming soon)
