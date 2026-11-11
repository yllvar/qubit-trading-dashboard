# Local Development Setup Guide

## The Problem with Localhost + Vercel

**Important:** You cannot use `localhost:8000` with a Vercel-deployed frontend. Here's why:

\`\`\`
❌ DOESN'T WORK:
Vercel (https://trading-qubit.vercel.app) → localhost:8000
   ↑                                              ↑
   Runs in user's browser                    Your local machine
   (localhost = user's computer)             (not accessible)

✅ WORKS:
Local Next.js (localhost:3000) → localhost:8000
        ↑                              ↑
   Your machine                   Your machine
   (same computer, can communicate)
\`\`\`

## Local Development Setup (Recommended)

### Step 1: Run FastAPI Backend Locally

\`\`\`bash
# Navigate to your FastAPI project directory
cd /path/to/your/fastapi-project

# Install dependencies
pip install -r requirements.txt

# Run the FastAPI server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
\`\`\`

Your API should now be running at `http://localhost:8000`

### Step 2: Configure Environment Variables

Create a `.env.local` file in your Next.js project root:

\`\`\`env
# Local Development Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
NEXT_PUBLIC_APP_ENV=development
\`\`\`

### Step 3: Run Next.js Frontend Locally

\`\`\`bash
# In your Next.js project directory
npm install

# Run the development server
npm run dev
\`\`\`

Your frontend should now be running at `http://localhost:3000`

### Step 4: Verify Connection

1. Open `http://localhost:3000` in your browser
2. Check the connection status bar (should show green indicators)
3. You should see your bots and portfolio data loading

## FastAPI CORS Configuration for Local Development

Make sure your FastAPI backend has CORS configured to allow `localhost:3000`:

\`\`\`python
# main.py or app.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS configuration for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Your routes here...
\`\`\`

## Alternative: Use ngrok for Remote Testing

If you need to test the Vercel deployment with your local backend:

### Step 1: Install ngrok

\`\`\`bash
# macOS
brew install ngrok

# Windows
choco install ngrok

# Or download from https://ngrok.com/download
\`\`\`

### Step 2: Expose Your Local Backend

\`\`\`bash
# Start ngrok tunnel to your FastAPI backend
ngrok http 8000
\`\`\`

You'll get a public URL like: `https://abc123.ngrok.io`

### Step 3: Update Vercel Environment Variables

In your Vercel project settings:

\`\`\`env
NEXT_PUBLIC_API_URL=https://abc123.ngrok.io
\`\`\`

### Step 4: Update FastAPI CORS

Add the ngrok URL to your CORS allowed origins:

\`\`\`python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://trading-qubit.vercel.app",
        "https://abc123.ngrok.io",  # Add your ngrok URL
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\`

## Troubleshooting

### Issue: "Failed to fetch" or "Network error"

**Check:**
1. Is FastAPI running? Visit `http://localhost:8000/docs` in your browser
2. Is Next.js running locally? (not on Vercel)
3. Are both on the same machine?

### Issue: CORS errors

**Solution:**
\`\`\`python
# Make sure your FastAPI CORS includes localhost:3000
allow_origins=[
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
\`\`\`

### Issue: "Connection refused"

**Check:**
1. FastAPI is running on port 8000: `lsof -i :8000` (macOS/Linux)
2. No firewall blocking the connection
3. Using `http://` not `https://` for localhost

## Development Workflow

### Daily Development

\`\`\`bash
# Terminal 1: Start FastAPI
cd /path/to/fastapi-project
uvicorn main:app --reload --port 8000

# Terminal 2: Start Next.js
cd /path/to/nextjs-project
npm run dev

# Open browser: http://localhost:3000
\`\`\`

### Testing on Vercel

1. Use ngrok to expose your local backend
2. Update Vercel environment variables with ngrok URL
3. Redeploy or wait for automatic deployment

### Production Deployment

1. Deploy FastAPI to Railway/Render/DigitalOcean (see BACKEND_DEPLOYMENT.md)
2. Update Vercel environment variables with production API URL
3. Deploy Next.js to Vercel

## Quick Reference

| Environment | Frontend URL | Backend URL | Use Case |
|-------------|-------------|-------------|----------|
| Local Dev | `localhost:3000` | `localhost:8000` | Daily development |
| Vercel + ngrok | `trading-qubit.vercel.app` | `abc123.ngrok.io` | Remote testing |
| Production | `trading-qubit.vercel.app` | `api.yourdomain.com` | Live app |

## Next Steps

1. Follow Step 1-4 above to set up local development
2. Once working locally, see BACKEND_DEPLOYMENT.md for production deployment
3. Update Vercel environment variables for production

## Need Help?

- FastAPI not starting? Check `requirements.txt` and Python version
- CORS errors? Verify `allow_origins` includes your frontend URL
- Port already in use? Change port: `uvicorn main:app --port 8001`
\`\`\`

```env file="" isHidden
