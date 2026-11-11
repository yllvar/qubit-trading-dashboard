# Production Deployment Guide

This guide covers deploying the Qubit Trading Dashboard to production with proper security and CORS configuration.

## Prerequisites

- Node.js 18+ installed
- FastAPI backend deployed and accessible
- Domain name configured (optional but recommended)

## Environment Setup

### 1. Frontend Environment Variables

Create `.env.production.local` with your production values:

\`\`\`env
NEXT_PUBLIC_APP_ENV=production
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1
NEXT_PUBLIC_FRONTEND_URL=https://yourdomain.com
\`\`\`

### 2. Backend Environment Variables

Configure your FastAPI backend with:

\`\`\`env
ENVIRONMENT=production
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
DATABASE_URL=your_production_database_url
JWT_SECRET_KEY=your_secure_random_secret_key
\`\`\`

## FastAPI CORS Configuration

### Step 1: Update main.py

Add CORS middleware to your FastAPI application:

\`\`\`python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI()

# Get allowed origins from environment
allowed_origins = os.getenv("ALLOWED_ORIGINS", "").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization", "Accept"],
    max_age=3600,
)
\`\`\`

### Step 2: Add Security Headers

\`\`\`python
@app.middleware("http")
async def add_security_headers(request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    return response
\`\`\`

### Step 3: Test CORS Configuration

\`\`\`bash
# Test from your frontend domain
curl -H "Origin: https://yourdomain.com" \
     -H "Access-Control-Request-Method: POST" \
     -H "Access-Control-Request-Headers: Content-Type, Authorization" \
     -X OPTIONS \
     https://api.yourdomain.com/api/v1/bots/

# Should return CORS headers:
# Access-Control-Allow-Origin: https://yourdomain.com
# Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
# Access-Control-Allow-Headers: Content-Type, Authorization, Accept
\`\`\`

## Next.js Deployment

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
\`\`\`

### Option 2: Docker

\`\`\`dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

Build and run:

\`\`\`bash
docker build -t qubit-dashboard .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1 \
  -e NEXT_PUBLIC_APP_ENV=production \
  qubit-dashboard
\`\`\`

### Option 3: Traditional Server

\`\`\`bash
# Build the application
npm run build

# Start production server
npm start

# Or use PM2 for process management
npm install -g pm2
pm2 start npm --name "qubit-dashboard" -- start
pm2 save
pm2 startup
\`\`\`

## Security Checklist

### Frontend Security

- ✅ Security headers configured in `next.config.mjs`
- ✅ Content Security Policy in `middleware.ts`
- ✅ HTTPS enforced (Strict-Transport-Security)
- ✅ XSS protection enabled
- ✅ Clickjacking protection (X-Frame-Options)
- ✅ MIME type sniffing disabled
- ✅ Environment variables properly scoped (NEXT_PUBLIC_*)

### Backend Security

- ✅ CORS configured with specific origins
- ✅ JWT authentication implemented
- ✅ Security headers added
- ✅ HTTPS enforced
- ✅ Rate limiting configured
- ✅ Input validation on all endpoints
- ✅ SQL injection prevention (parameterized queries)

## Monitoring and Logging

### Frontend Monitoring

Add error tracking (optional):

\`\`\`typescript
// lib/error-tracking.ts
export function logError(error: Error, context?: Record<string, any>) {
  if (process.env.NEXT_PUBLIC_APP_ENV === "production") {
    // Send to your error tracking service (Sentry, LogRocket, etc.)
    console.error("Production Error:", error, context)
  } else {
    console.error("Development Error:", error, context)
  }
}
\`\`\`

### Backend Monitoring

Add logging middleware:

\`\`\`python
import logging
from fastapi import Request
import time

logger = logging.getLogger(__name__)

@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    
    logger.info(
        f"{request.method} {request.url.path} "
        f"completed in {process_time:.2f}s "
        f"with status {response.status_code}"
    )
    
    return response
\`\`\`

## Performance Optimization

### Frontend

1. Enable image optimization
2. Use dynamic imports for large components
3. Implement caching strategies
4. Enable compression

### Backend

1. Add Redis caching for frequently accessed data
2. Implement database connection pooling
3. Use async/await for I/O operations
4. Add rate limiting

## Troubleshooting

### CORS Errors

**Problem**: "Access to fetch at 'https://api.yourdomain.com' from origin 'https://yourdomain.com' has been blocked by CORS policy"

**Solution**:
1. Verify `ALLOWED_ORIGINS` includes your frontend domain
2. Check CORS middleware is properly configured
3. Ensure preflight requests (OPTIONS) are handled
4. Verify credentials are allowed if using cookies

### Connection Errors

**Problem**: "Failed to fetch" or "Network request failed"

**Solution**:
1. Verify API URL is correct in environment variables
2. Check backend is running and accessible
3. Test API endpoint directly with curl
4. Check firewall rules and security groups

### Authentication Errors

**Problem**: "401 Unauthorized" errors

**Solution**:
1. Verify JWT token is being sent in Authorization header
2. Check token expiration
3. Verify JWT secret matches between frontend and backend
4. Check token storage (localStorage) is working

## Health Checks

Add health check endpoints:

### Frontend

\`\`\`typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    environment: process.env.NEXT_PUBLIC_APP_ENV,
  })
}
\`\`\`

### Backend

\`\`\`python
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "environment": os.getenv("ENVIRONMENT"),
    }
\`\`\`

## Backup and Recovery

1. Regular database backups
2. Environment variable backups
3. Code repository backups
4. Disaster recovery plan

## Support

For issues or questions:
1. Check TROUBLESHOOTING.md
2. Review application logs
3. Test API endpoints directly
4. Verify environment variables

## Next Steps

After deployment:
1. Monitor error rates
2. Set up alerts for downtime
3. Configure automated backups
4. Implement CI/CD pipeline
5. Add performance monitoring
