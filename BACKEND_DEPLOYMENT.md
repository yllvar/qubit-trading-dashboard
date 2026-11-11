# FastAPI Backend Deployment Guide

This guide will help you deploy your FastAPI backend to production so your Vercel-hosted frontend can connect to it.

## Problem

Your Next.js frontend is deployed to Vercel at `https://trading-qubit.vercel.app/`, but your `NEXT_PUBLIC_API_URL` is set to `http://localhost:8000/`, which only works on your local machine.

**Why this doesn't work:**
- Localhost refers to the machine running the code
- When deployed to Vercel, "localhost" refers to Vercel's servers, not your local machine
- Your local FastAPI backend is not accessible from the internet

## Solution

Deploy your FastAPI backend to a publicly accessible URL.

---

## Deployment Options

### Option 1: Railway (Recommended - Easiest)

**Pros:** Free tier, automatic deployments, built-in PostgreSQL
**Cons:** Limited free tier hours

#### Steps:

1. **Create a Railway account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Prepare your FastAPI project**
   \`\`\`bash
   # Create requirements.txt if you don't have one
   pip freeze > requirements.txt
   \`\`\`

3. **Create a Procfile** in your backend directory:
   \`\`\`
   web: uvicorn main:app --host 0.0.0.0 --port $PORT
   \`\`\`

4. **Deploy to Railway**
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Railway will auto-detect Python and deploy

5. **Configure environment variables**
   - Go to your project → Variables
   - Add your environment variables (database URLs, API keys, etc.)

6. **Get your deployment URL**
   - Railway will provide a URL like `https://your-app.railway.app`
   - Copy this URL

7. **Update Vercel environment variables**
   - Go to Vercel → Your Project → Settings → Environment Variables
   - Update `NEXT_PUBLIC_API_URL` to `https://your-app.railway.app`
   - Redeploy your frontend

---

### Option 2: Render

**Pros:** Free tier, easy setup, automatic SSL
**Cons:** Slower cold starts on free tier

#### Steps:

1. **Create a Render account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Prepare your project**
   \`\`\`bash
   # Create requirements.txt
   pip freeze > requirements.txt
   \`\`\`

3. **Create a render.yaml** (optional but recommended):
   \`\`\`yaml
   services:
     - type: web
       name: qubit-trading-api
       env: python
       buildCommand: pip install -r requirements.txt
       startCommand: uvicorn main:app --host 0.0.0.0 --port $PORT
       envVars:
         - key: PYTHON_VERSION
           value: 3.11
   \`\`\`

4. **Deploy**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - Build Command: `pip install -r requirements.txt`
     - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

5. **Get your URL**
   - Render provides a URL like `https://your-app.onrender.com`

6. **Update Vercel**
   - Set `NEXT_PUBLIC_API_URL` to `https://your-app.onrender.com`

---

### Option 3: DigitalOcean App Platform

**Pros:** Reliable, good performance, $5/month tier
**Cons:** No free tier

#### Steps:

1. **Create a DigitalOcean account**
   - Go to [digitalocean.com](https://digitalocean.com)
   - Sign up and add payment method

2. **Create an App**
   - Go to Apps → Create App
   - Connect your GitHub repository

3. **Configure**
   - Detected as Python app
   - Build Command: `pip install -r requirements.txt`
   - Run Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

4. **Deploy and get URL**
   - DigitalOcean provides a URL like `https://your-app.ondigitalocean.app`

5. **Update Vercel**
   - Set `NEXT_PUBLIC_API_URL` to your DigitalOcean URL

---

### Option 4: AWS EC2 (Advanced)

**Pros:** Full control, scalable, many AWS services
**Cons:** More complex setup, requires DevOps knowledge

#### Quick Steps:

1. Launch an EC2 instance (Ubuntu recommended)
2. Install Python and dependencies
3. Set up Nginx as reverse proxy
4. Configure SSL with Let's Encrypt
5. Use systemd to run FastAPI as a service
6. Point your domain to the EC2 instance

**Detailed guide:** See AWS documentation

---

## Configure CORS on Your Backend

Once deployed, update your FastAPI CORS configuration:

\`\`\`python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Update with your actual frontend URL
origins = [
    "https://trading-qubit.vercel.app",
    "http://localhost:3000",  # For local development
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\`

---

## Update Vercel Environment Variables

1. Go to [vercel.com](https://vercel.com)
2. Select your project
3. Go to Settings → Environment Variables
4. Update or add:
   \`\`\`
   NEXT_PUBLIC_API_URL=https://your-deployed-backend.com
   NEXT_PUBLIC_APP_ENV=production
   \`\`\`
5. Redeploy your application

---

## Verify Deployment

1. **Check backend health**
   \`\`\`bash
   curl https://your-backend-url.com/docs
   \`\`\`
   You should see the FastAPI Swagger documentation.

2. **Check CORS**
   \`\`\`bash
   curl -H "Origin: https://trading-qubit.vercel.app" \
        -H "Access-Control-Request-Method: GET" \
        -X OPTIONS \
        https://your-backend-url.com/api/v1/bots/
   \`\`\`
   Should return CORS headers.

3. **Test from frontend**
   - Visit your Vercel deployment
   - Check browser console for API requests
   - Verify data loads correctly

---

## Troubleshooting

### "CORS policy" error
- Ensure your backend CORS configuration includes your Vercel URL
- Check that credentials are allowed if using authentication

### "Failed to fetch" error
- Verify your backend is running and accessible
- Check the URL is correct (no typos)
- Ensure your backend is using HTTPS (required for production)

### "502 Bad Gateway" error
- Backend might be down or crashed
- Check backend logs on your hosting platform
- Verify the start command is correct

### Environment variables not working
- Ensure you've set them in your hosting platform
- Restart/redeploy after changing environment variables
- Check variable names match exactly (case-sensitive)

---

## Cost Comparison

| Platform | Free Tier | Paid Tier | Best For |
|----------|-----------|-----------|----------|
| Railway | 500 hours/month | $5/month | Quick deployments |
| Render | 750 hours/month | $7/month | Simple apps |
| DigitalOcean | None | $5/month | Production apps |
| AWS EC2 | 750 hours/month (1 year) | Variable | Enterprise |

---

## Next Steps

1. Choose a deployment platform
2. Deploy your FastAPI backend
3. Update `NEXT_PUBLIC_API_URL` in Vercel
4. Configure CORS on your backend
5. Test the connection
6. Monitor your application

For more help, see:
- [FastAPI Deployment Docs](https://fastapi.tiangolo.com/deployment/)
- [Railway Docs](https://docs.railway.app/)
- [Render Docs](https://render.com/docs)
\`\`\`

```env file="" isHidden
