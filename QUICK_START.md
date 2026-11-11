# Quick Start Guide

Get your Qubit Trading Dashboard up and running in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- Python 3.9+ installed (for FastAPI backend)
- Git installed

---

## Step 1: Clone and Install Frontend

\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/qubit-trading-dashboard.git
cd qubit-trading-dashboard

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Start development server
npm run dev
\`\`\`

Your frontend will be running at `http://localhost:3000`

---

## Step 2: Set Up FastAPI Backend

### Option A: Use Existing Backend

If you already have a FastAPI backend running:

1. Make sure it's running on `http://localhost:8000`
2. Verify CORS is configured to allow `http://localhost:3000`
3. Check the API is accessible at `http://localhost:8000/docs`

### Option B: Set Up New Backend

\`\`\`bash
# Navigate to your backend directory
cd ../your-fastapi-backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
\`\`\`

Your backend will be running at `http://localhost:8000`

---

## Step 3: Configure CORS on Backend

Update your FastAPI backend to allow requests from the frontend:

\`\`\`python
# main.py or app.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Frontend dev server
        "https://your-app.vercel.app",  # Production (add later)
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\`

---

## Step 4: Verify Connection

1. Open `http://localhost:3000` in your browser
2. Check the connection status bar at the top
3. You should see:
   - ✅ Connected (green)
   - ✅ WebSocket (green) 
   - ✅ Redis (green)

If you see "API Disconnected":
- Verify backend is running on port 8000
- Check CORS configuration
- Look at browser console for errors

---

## Step 5: Test the Application

### Create a Bot

1. Click the "Create" button (center of bottom navigation)
2. Fill in bot details:
   - Name: "Test Bot"
   - Assets: ["BTC/USD"]
   - Interval: "1h"
   - Allocation: 100
3. Click "Create Bot"

### View Bots

1. Navigate to "Bots" tab
2. You should see your created bot
3. Try Start/Stop/Pause actions

### Check Dashboard

1. Navigate to "Dashboard" tab
2. View portfolio summary
3. See active bots and recent trades

---

## Development Workflow

### Frontend Development

\`\`\`bash
# Start dev server with hot reload
npm run dev

# Run linting
npm run lint

# Build for production
npm run build

# Start production server
npm start
\`\`\`

### Backend Development

\`\`\`bash
# Activate virtual environment
source venv/bin/activate

# Run with auto-reload
uvicorn main:app --reload

# View API documentation
# Open http://localhost:8000/docs
\`\`\`

---

## Common Issues

### "Cannot connect to API"

**Problem:** Frontend can't reach backend

**Solutions:**
1. Verify backend is running: `curl http://localhost:8000/docs`
2. Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
3. Ensure CORS is configured on backend
4. Check firewall isn't blocking port 8000

### "CORS policy" error

**Problem:** Browser blocking cross-origin requests

**Solutions:**
1. Add your frontend URL to backend CORS origins
2. Ensure `allow_credentials=True` in CORS config
3. Restart backend after CORS changes

### "404 Not Found" on API calls

**Problem:** API endpoints don't match

**Solutions:**
1. Check your backend routes match the OpenAPI spec
2. Verify base URL doesn't have double slashes
3. Check API version in URL (`/api/v1/`)

### Environment variables not working

**Problem:** Changes to `.env.local` not taking effect

**Solutions:**
1. Restart Next.js dev server (`Ctrl+C` then `npm run dev`)
2. Clear browser cache
3. Check variable names start with `NEXT_PUBLIC_`

---

## Next Steps

### For Development

- [ ] Set up database (PostgreSQL recommended)
- [ ] Configure authentication
- [ ] Add more bot strategies
- [ ] Implement WebSocket for real-time updates

### For Production

- [ ] Deploy backend (see `BACKEND_DEPLOYMENT.md`)
- [ ] Deploy frontend to Vercel
- [ ] Set up monitoring and logging
- [ ] Configure production database
- [ ] Set up CI/CD pipeline

---

## Useful Commands

\`\`\`bash
# Frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks

# Backend
uvicorn main:app --reload              # Dev server
uvicorn main:app --host 0.0.0.0        # Expose to network
pytest                                  # Run tests
alembic upgrade head                    # Run migrations
\`\`\`

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Deployment Guide](./BACKEND_DEPLOYMENT.md)
- [Troubleshooting Guide](./TROUBLESHOOTING.md)
- [Security Guide](./SECURITY.md)

---

## Getting Help

If you encounter issues:

1. Check the [Troubleshooting Guide](./TROUBLESHOOTING.md)
2. Review browser console for errors
3. Check backend logs for API errors
4. Open an issue on GitHub
5. Join our Discord community

---

## What's Next?

Now that you have the app running locally, you can:

1. **Explore the UI**: Navigate through Dashboard, Bots, Trades, and Settings
2. **Create Test Bots**: Experiment with different configurations
3. **Customize**: Modify components and styling to match your needs
4. **Deploy**: Follow the deployment guide to go live

Happy trading! 🚀
