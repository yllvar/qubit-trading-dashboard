# Troubleshooting Guide

## API Connection Issues

### Error: "Cannot connect to API"

This error occurs when the Next.js frontend cannot reach the FastAPI backend. Follow these steps to resolve:

#### 1. Verify FastAPI Backend is Running

Check if your FastAPI server is running on port 8000:

\`\`\`bash
# Test the API directly
curl http://localhost:8000/api/v1/bots/

# Or check the OpenAPI docs
open http://localhost:8000/docs
\`\`\`

If the backend is not running, start it:

\`\`\`bash
# Navigate to your FastAPI project directory
cd /path/to/fastapi-backend

# Start the server
uvicorn main:app --reload --port 8000
\`\`\`

#### 2. Configure CORS in FastAPI

The most common issue is missing CORS configuration. Add this to your FastAPI `main.py`:

\`\`\`python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# IMPORTANT: Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Next.js dev server
        "http://localhost:3001",
        "https://your-production-domain.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Your routes here...
\`\`\`

#### 3. Check Environment Variables

Verify your `.env.local` file exists and has the correct API URL:

\`\`\`bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
\`\`\`

**Important**: After changing environment variables, restart the Next.js dev server:

\`\`\`bash
# Stop the server (Ctrl+C)
# Then restart
npm run dev
\`\`\`

#### 4. Verify Network Connectivity

Test if the API is reachable from your browser:

1. Open browser console (F12)
2. Run this command:

\`\`\`javascript
fetch('http://localhost:8000/api/v1/bots/')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error)
\`\`\`

If you see a CORS error, go back to step 2.

### Error: "API returned HTML instead of JSON"

This means the API endpoint returned an HTML error page instead of JSON. Common causes:

#### 1. Wrong Endpoint Path

Check if the endpoint exists in your FastAPI backend:

\`\`\`bash
# List all available endpoints
curl http://localhost:8000/openapi.json | jq '.paths | keys'
\`\`\`

Compare with the paths in `lib/api.ts`.

#### 2. 404 Not Found

The endpoint doesn't exist. Verify:
- The route is defined in FastAPI
- The path matches exactly (including trailing slashes)
- The HTTP method is correct (GET, POST, etc.)

#### 3. 500 Internal Server Error

Check your FastAPI logs for error details:

\`\`\`bash
# FastAPI will show detailed error traces in the terminal
# Look for Python exceptions and stack traces
\`\`\`

### Error: "Failed to fetch"

This is a network-level error. Possible causes:

#### 1. Backend Not Running

\`\`\`bash
# Check if port 8000 is in use
lsof -i :8000

# Or on Windows
netstat -ano | findstr :8000
\`\`\`

#### 2. Firewall Blocking

Temporarily disable firewall to test:

\`\`\`bash
# macOS
sudo pfctl -d

# Linux (Ubuntu)
sudo ufw disable
\`\`\`

#### 3. Wrong Port

Verify FastAPI is running on port 8000:

\`\`\`bash
# Check FastAPI startup logs
# Should show: "Uvicorn running on http://127.0.0.1:8000"
\`\`\`

## Authentication Issues

### Error: "Unauthorized" or 401 Status

The API requires authentication but no valid token was provided.

#### Solution:

For development, you can bypass authentication by:

1. Using mock data (already implemented as fallback)
2. Or implementing a development token in FastAPI:

\`\`\`python
# In your FastAPI backend
from fastapi import Header, HTTPException

async def verify_token(authorization: str = Header(None)):
    if not authorization:
        # Allow requests without auth in development
        if os.getenv("ENVIRONMENT") == "development":
            return {"user_id": "dev-user"}
        raise HTTPException(status_code=401, detail="Not authenticated")
    # ... rest of auth logic
\`\`\`

## Browser Console Debugging

### Enable Detailed Logging

The application includes detailed logging. Open browser console (F12) and look for:

- `[v0] API Request:` - Shows outgoing requests
- `[v0] API Response status:` - Shows response codes
- `[v0] Response content-type:` - Shows what the API returned
- `[v0] API Error:` - Shows error details

### Common Console Messages

**"Using mock bot data - API unavailable"**
- This is normal when API is not connected
- The app will use demo data for testing

**"Network error - API might not be running or CORS not configured"**
- Backend is not reachable
- Follow steps in "API Connection Issues" above

## Still Having Issues?

### 1. Check All Services

\`\`\`bash
# Terminal 1: FastAPI backend
cd /path/to/fastapi-backend
uvicorn main:app --reload --port 8000

# Terminal 2: Next.js frontend
cd /path/to/nextjs-dashboard
npm run dev
\`\`\`

### 2. Test API Directly

\`\`\`bash
# Test without authentication
curl -X GET http://localhost:8000/api/v1/bots/ \
  -H "Content-Type: application/json"

# Should return JSON, not HTML
\`\`\`

### 3. Clear Browser Cache

Sometimes cached responses cause issues:

1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"

### 4. Check FastAPI Logs

Look at your FastAPI terminal for:
- CORS errors
- 404 errors
- Python exceptions
- Database connection issues

### 5. Verify OpenAPI Schema

Compare your actual API with what the frontend expects:

\`\`\`bash
# Download your API schema
curl http://localhost:8000/openapi.json > actual-api.json

# Compare with expected endpoints in lib/api.ts
\`\`\`

## Quick Fix Checklist

- [ ] FastAPI backend is running on port 8000
- [ ] CORS middleware is configured in FastAPI
- [ ] `.env.local` file exists with correct API URL
- [ ] Next.js dev server has been restarted after env changes
- [ ] Browser console shows detailed error messages
- [ ] Can access `http://localhost:8000/docs` in browser
- [ ] No firewall blocking localhost connections

If all checks pass and it still doesn't work, check the browser console for the exact error message and search for it in this guide.
