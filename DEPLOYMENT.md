# Deployment Guide

## Quick Deploy Options

### 1. Vercel (Recommended - Easiest)

Vercel is the recommended platform for deploying Next.js applications.

**Steps:**

1. Push your code to GitHub/GitLab/Bitbucket

2. Visit [vercel.com](https://vercel.com) and sign in

3. Click "New Project"

4. Import your repository

5. Vercel will auto-detect Next.js and configure everything

6. Click "Deploy"

**CLI Deployment:**
```bash
npm install -g vercel
vercel login
vercel
```

**Custom Domain:**
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records as instructed

---

### 2. Docker Deployment

**Create Dockerfile:**

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

**Create .dockerignore:**
```
node_modules
.next
.git
*.log
```

**Build and Run:**
```bash
docker build -t api-key-validator .
docker run -p 3000:3000 api-key-validator
```

**Docker Compose:**
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

---

### 3. AWS Deployment

**Option A: AWS Amplify**

1. Push code to GitHub
2. Go to AWS Amplify Console
3. Connect your repository
4. Amplify auto-detects Next.js
5. Deploy

**Option B: AWS EC2**

```bash
# SSH into EC2 instance
ssh -i your-key.pem ec2-user@your-instance-ip

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Clone and setup
git clone <your-repo>
cd api-key-validator
npm install
npm run build

# Install PM2 for process management
sudo npm install -g pm2
pm2 start npm --name "api-validator" -- start
pm2 startup
pm2 save

# Setup Nginx reverse proxy
sudo yum install nginx
sudo nano /etc/nginx/conf.d/api-validator.conf
```

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

### 4. DigitalOcean App Platform

1. Push code to GitHub
2. Go to DigitalOcean → Apps
3. Create New App
4. Connect repository
5. Select branch
6. DigitalOcean auto-detects Next.js
7. Deploy

---

### 5. Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Deploy

**netlify.toml:**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

### 6. Railway

1. Visit [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Railway auto-detects Next.js
5. Deploy

---

## Environment Configuration

### Production Environment Variables

Create `.env.production` (optional):
```bash
# No environment variables required for basic functionality
# Add custom variables here if needed
NEXT_PUBLIC_APP_NAME=API Key Validator
```

---

## SSL/HTTPS Setup

### Using Let's Encrypt (for self-hosted)

```bash
# Install Certbot
sudo yum install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo certbot renew --dry-run
```

---

## Performance Optimization

### 1. Enable Caching

Add to `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  // ... existing config
  
  // Enable static optimization
  output: 'standalone',
  
  // Compress responses
  compress: true,
};
```

### 2. CDN Setup

For static assets, use a CDN:
- Cloudflare
- AWS CloudFront
- Vercel Edge Network (automatic)

---

## Monitoring & Logging

### Recommended Tools

1. **Vercel Analytics** (if using Vercel)
2. **Sentry** for error tracking
3. **LogRocket** for session replay
4. **Google Analytics** for usage metrics

### Setup Sentry (Optional)

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

---

## Security Checklist

Before deploying to production:

- [ ] Enable HTTPS/SSL
- [ ] Set secure headers (already configured in next.config.ts)
- [ ] Implement rate limiting
- [ ] Enable CORS properly
- [ ] Remove console.logs from production
- [ ] Set up monitoring
- [ ] Configure firewall rules
- [ ] Regular dependency updates
- [ ] Backup strategy

---

## Scaling Considerations

### Horizontal Scaling

- Use load balancer (AWS ELB, Nginx)
- Deploy multiple instances
- Session management (if needed)

### Vertical Scaling

- Increase server resources
- Optimize database queries (if added)
- Enable caching layers

---

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm test
      
    - name: Build
      run: npm run build
      
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## Troubleshooting Deployment

### Common Issues

**Build fails:**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

**Port already in use:**
```bash
# Change port
PORT=3001 npm start
```

**Memory issues:**
```bash
# Increase Node memory
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

---

## Post-Deployment

1. Test all functionality
2. Monitor error logs
3. Check performance metrics
4. Set up uptime monitoring (UptimeRobot, Pingdom)
5. Configure backup strategy
6. Document deployment process

---

## Support

For deployment issues:
- Check Next.js deployment docs
- Review platform-specific documentation
- Open an issue on GitHub
