# Qubit Trading Dashboard

A modern, mobile-first Next.js trading dashboard application for automated trading bot management, connected to a FastAPI backend.

## Features

- **Dashboard**: Real-time portfolio overview, active bots summary, and recent trades
- **Bot Management**: Create, configure, start, stop, and pause trading bots
- **Trade History**: Comprehensive trade tracking with filtering and export
- **Settings**: User profile management and preferences
- **Mobile-First Design**: Responsive UI optimized for all devices
- **Real-time Updates**: Live bot status and portfolio tracking
- **Mock Data Fallback**: Graceful degradation when API is unavailable

---

## Quick Start

### Prerequisites

- Node.js 18+ installed
- FastAPI backend (see [Backend Setup](#backend-setup))
- Git

### Installation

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

Visit `http://localhost:3000` to see the application.

For detailed setup instructions, see [QUICK_START.md](./QUICK_START.md)

---

## Backend Setup

### Local Development

Your FastAPI backend must be running and configured with CORS:

\`\`\`python
# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Next.js dev server
        "https://your-app.vercel.app",  # Production
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\`

Start your backend:
\`\`\`bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
\`\`\`

### Production Deployment

**Important**: You cannot use `localhost` in production. Deploy your backend first:

- [Railway](https://railway.app) (Recommended - Free tier)
- [Render](https://render.com) (Free tier available)
- [DigitalOcean](https://digitalocean.com) ($5/month)
- AWS, GCP, Azure

See [BACKEND_DEPLOYMENT.md](./BACKEND_DEPLOYMENT.md) for detailed deployment instructions.

---

## Environment Variables

Create a `.env.local` file (copy from `.env.local.example`):

\`\`\`env
# Environment (development | staging | production)
NEXT_PUBLIC_APP_ENV=development

# FastAPI Backend URL (DO NOT include /api/v1)
NEXT_PUBLIC_API_URL=http://localhost:8000

# Frontend URL (for CORS)
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
\`\`\`

**Production Setup:**
1. Deploy your FastAPI backend
2. Update `NEXT_PUBLIC_API_URL` to your deployed backend URL
3. Update `NEXT_PUBLIC_FRONTEND_URL` to your Vercel/production URL
4. Configure CORS on backend to allow your frontend URL

---

## API Endpoints

The application integrates with these FastAPI endpoints:

### Authentication
- `POST /api/v1/auth/nonce` - Get authentication nonce
- `POST /api/v1/auth/verify` - Verify wallet signature

### Bot Management
- `GET /api/v1/bots/` - List all bots (with pagination and filters)
- `POST /api/v1/bots/` - Create new bot
- `GET /api/v1/bots/{id}` - Get bot details
- `PUT /api/v1/bots/{id}` - Update bot configuration
- `DELETE /api/v1/bots/{id}` - Delete bot
- `POST /api/v1/bots/{id}/start` - Start bot
- `POST /api/v1/bots/{id}/stop` - Stop bot
- `POST /api/v1/bots/{id}/pause` - Pause bot
- `GET /api/v1/bots/{id}/stats` - Get bot statistics
- `GET /api/v1/bots/{id}/trades` - Get bot trades

### User & Portfolio
- `GET /api/v1/user/profile` - Get user profile
- `PUT /api/v1/user/profile` - Update user profile
- `GET /api/v1/user/portfolio` - Get portfolio summary

---

## Project Structure

\`\`\`
qubit-trading-dashboard/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Dashboard page
│   ├── bots/                # Bots management
│   ├── trades/              # Trade history
│   ├── settings/            # User settings
│   └── actions/             # Server Actions
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── bot-card.tsx         # Bot display card
│   ├── header.tsx           # App header
│   └── ...
├── lib/                     # Utilities
│   ├── api.ts               # API client
│   ├── api-config.ts        # API configuration
│   └── utils.ts             # Helper functions
├── hooks/                   # Custom React hooks
└── public/                  # Static assets
\`\`\`

---

## Development

### Available Scripts

\`\`\`bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
\`\`\`

### Debug Mode

The application includes comprehensive logging. Check browser console for:

- `[v0] API Request:` - Outgoing API calls with URLs
- `[v0] API Response:` - Response status and data
- `[v0] Error:` - Detailed error messages
- `[v0] Network error:` - Connection issues

Enable debug logs by setting `NEXT_PUBLIC_APP_ENV=development`

---

## Troubleshooting

### "Cannot connect to API" Error

**Symptoms**: Red error banner, "API Disconnected" status

**Solutions**:
1. Verify backend is running: `curl http://localhost:8000/docs`
2. Check CORS configuration on backend
3. Verify `.env.local` has correct `NEXT_PUBLIC_API_URL`
4. Check browser console for detailed error messages

### "Production Deployment Error"

**Symptoms**: Error about localhost in production

**Cause**: Frontend deployed to Vercel but `NEXT_PUBLIC_API_URL` still points to localhost

**Solution**: 
1. Deploy your FastAPI backend (see [BACKEND_DEPLOYMENT.md](./BACKEND_DEPLOYMENT.md))
2. Update `NEXT_PUBLIC_API_URL` in Vercel environment variables
3. Redeploy your frontend

### "CORS policy" Error

**Symptoms**: Browser blocks API requests

**Solutions**:
1. Add your frontend URL to backend CORS `allow_origins`
2. Ensure `allow_credentials=True` in CORS config
3. Restart backend after CORS changes

### Double Slash in URLs

**Symptoms**: API calls to `http://localhost:8000//bots/`

**Solution**: Remove trailing slash from `NEXT_PUBLIC_API_URL`
\`\`\`env
# ✅ Correct
NEXT_PUBLIC_API_URL=http://localhost:8000

# ❌ Wrong
NEXT_PUBLIC_API_URL=http://localhost:8000/
\`\`\`

For more issues, see [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

---

## Deployment

### Deploy Frontend to Vercel

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# - NEXT_PUBLIC_API_URL=https://your-backend.railway.app
# - NEXT_PUBLIC_APP_ENV=production
# - NEXT_PUBLIC_FRONTEND_URL=https://your-app.vercel.app
\`\`\`

### Deploy Backend

See [BACKEND_DEPLOYMENT.md](./BACKEND_DEPLOYMENT.md) for comprehensive deployment guides for:
- Railway (Recommended)
- Render
- DigitalOcean
- AWS EC2

---

## Security

The application implements:
- JWT token authentication
- Secure token storage
- CORS protection
- Content Security Policy headers
- XSS protection
- HTTPS enforcement in production

See [SECURITY.md](./SECURITY.md) for security best practices.

---

## Documentation

- [Quick Start Guide](./QUICK_START.md) - Get started in 5 minutes
- [Backend Deployment](./BACKEND_DEPLOYMENT.md) - Deploy FastAPI backend
- [Troubleshooting](./TROUBLESHOOTING.md) - Common issues and solutions
- [Security Guide](./SECURITY.md) - Security best practices
- [API Documentation](./DEPLOYMENT.md) - Full API reference

---

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui
- **State Management**: React hooks, Server Actions
- **API Client**: Fetch API with retry logic
- **Backend**: FastAPI (Python)
- **Deployment**: Vercel (frontend), Railway/Render (backend)

---

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## License

MIT License - see [LICENSE](./LICENSE) for details

---

## Support

- **Documentation**: Check the guides in this repository
- **Issues**: Open an issue on GitHub
- **Discussions**: Join our Discord community

---

## Roadmap

- [ ] WebSocket integration for real-time updates
- [ ] Advanced charting with TradingView
- [ ] Multi-exchange support
- [ ] Backtesting functionality
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard

---

Made with ❤️ by the Qubit Trading Team
