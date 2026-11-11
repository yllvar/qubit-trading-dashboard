# Quick Start - Local Development

Get your Qubit Trading Dashboard running locally in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- Python 3.8+ installed
- FastAPI backend code

## Step 1: Start FastAPI Backend (Terminal 1)

\`\`\`bash
# Navigate to your FastAPI project
cd /path/to/your/fastapi-project

# Install dependencies (first time only)
pip install fastapi uvicorn python-multipart

# Start the server
uvicorn main:app --reload --port 8000
\`\`\`

**Verify it's running:** Open http://localhost:8000/docs in your browser

## Step 2: Configure Next.js (One-time setup)

\`\`\`bash
# In your Next.js project directory
cd /path/to/qubit-trading-dashboard

# Copy environment variables
cp .env.local.example .env.local

# Install dependencies (first time only)
npm install
\`\`\`

The default `.env.local` should contain:
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
NEXT_PUBLIC_APP_ENV=development
\`\`\`

## Step 3: Start Next.js Frontend (Terminal 2)

\`\`\`bash
# In your Next.js project directory
npm run dev
\`\`\`

## Step 4: Open Your Browser

Navigate to: **http://localhost:3000**

You should see:
- ✅ Green connection indicators (Connected, WebSocket, Redis)
- ✅ Your bots loading from the API
- ✅ Portfolio data displaying

## Troubleshooting

### ❌ "Cannot connect to API" error?

**Check FastAPI is running:**
\`\`\`bash
curl http://localhost:8000/docs
\`\`\`

**Check CORS configuration in your FastAPI `main.py`:**
\`\`\`python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\`

### ❌ "Port already in use" error?

**For FastAPI (port 8000):**
\`\`\`bash
# Find and kill the process
lsof -ti:8000 | xargs kill -9

# Or use a different port
uvicorn main:app --reload --port 8001
# Then update NEXT_PUBLIC_API_URL=http://localhost:8001
\`\`\`

**For Next.js (port 3000):**
\`\`\`bash
# Find and kill the process
lsof -ti:3000 | xargs kill -9

# Or Next.js will automatically suggest port 3001
\`\`\`

### ❌ Still not working?

1. Check both terminals for error messages
2. Verify you're running Next.js **locally** (not on Vercel)
3. Make sure both servers are on the same machine
4. See [LOCAL_DEVELOPMENT.md](./LOCAL_DEVELOPMENT.md) for detailed troubleshooting

## Daily Development Workflow

\`\`\`bash
# Terminal 1: FastAPI
cd /path/to/fastapi-project
uvicorn main:app --reload --port 8000

# Terminal 2: Next.js
cd /path/to/qubit-trading-dashboard
npm run dev

# Browser: http://localhost:3000
\`\`\`

## Next Steps

- ✅ Local development working? Great!
- 📖 Ready for production? See [BACKEND_DEPLOYMENT.md](./BACKEND_DEPLOYMENT.md)
- 🔧 Need help? See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

## Common Questions

**Q: Can I use the Vercel deployment with localhost backend?**
A: No, Vercel cannot access your localhost. You must run Next.js locally or deploy your backend.

**Q: Do I need to restart the servers when I make changes?**
A: No, both FastAPI (`--reload`) and Next.js automatically reload on file changes.

**Q: Can I use a different port?**
A: Yes, just update the port in the command and in your `.env.local` file.
