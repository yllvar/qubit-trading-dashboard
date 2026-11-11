"use client"

import { AlertTriangle, ExternalLink, Server, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { API_CONFIG, isLocalhostInProduction, FRONTEND_URL } from "@/lib/api-config"

export function ApiErrorBanner() {
  const isProductionError = isLocalhostInProduction
  const isLocalhost = API_CONFIG.baseUrl.includes("localhost") || API_CONFIG.baseUrl.includes("127.0.0.1")

  return (
    <div
      className={`mx-4 mt-4 border rounded-lg p-4 ${
        isProductionError ? "bg-red-50 border-red-200" : "bg-yellow-50 border-yellow-200"
      }`}
    >
      <div className="flex items-start gap-3">
        {isProductionError ? (
          <Server className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        )}
        <div className="flex-1">
          {isProductionError ? (
            <>
              <h3 className="text-sm font-semibold text-red-900">Production Deployment Error</h3>
              <p className="mt-1 text-xs text-red-800">
                Your app is deployed to production but trying to connect to localhost. This will never work!
              </p>
              <div className="mt-2 bg-red-100 rounded p-2 text-xs text-red-900 font-mono">
                <div>Frontend: {FRONTEND_URL}</div>
                <div>API: {API_CONFIG.baseUrl} ❌</div>
              </div>
              <p className="mt-2 text-xs text-red-800 font-semibold">Choose one option:</p>
              <div className="mt-2 space-y-2">
                <div className="bg-white rounded p-2 border border-red-200">
                  <p className="text-xs font-semibold text-red-900">Option 1: Local Development (Recommended)</p>
                  <p className="text-xs text-red-800 mt-1">Run Next.js locally instead of on Vercel:</p>
                  <code className="block mt-1 bg-gray-900 text-green-400 p-2 rounded text-xs">npm run dev</code>
                  <p className="text-xs text-red-700 mt-1">Then open http://localhost:3000</p>
                </div>
                <div className="bg-white rounded p-2 border border-red-200">
                  <p className="text-xs font-semibold text-red-900">Option 2: Deploy Backend</p>
                  <p className="text-xs text-red-800 mt-1">
                    Deploy FastAPI to Railway/Render and update NEXT_PUBLIC_API_URL
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <h3 className="text-sm font-semibold text-yellow-900">Cannot Connect to API</h3>
              <p className="mt-1 text-xs text-yellow-800">The application cannot connect to the FastAPI backend.</p>

              {isLocalhost && (
                <div className="mt-2 bg-yellow-100 rounded p-2 border border-yellow-300">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-yellow-700" />
                    <p className="text-xs font-semibold text-yellow-900">Local Development Checklist:</p>
                  </div>
                  <ol className="mt-2 text-xs text-yellow-800 space-y-1 list-decimal list-inside">
                    <li>
                      Is FastAPI running? Check:{" "}
                      <code className="bg-yellow-200 px-1 rounded">http://localhost:8000/docs</code>
                    </li>
                    <li>Is Next.js running locally? (not on Vercel)</li>
                    <li>
                      CORS configured? Add <code className="bg-yellow-200 px-1 rounded">http://localhost:3000</code> to
                      allowed origins
                    </li>
                  </ol>
                  <div className="mt-2 bg-gray-900 text-green-400 p-2 rounded text-xs font-mono">
                    <div># Terminal 1: Start FastAPI</div>
                    <div>uvicorn main:app --reload --port 8000</div>
                    <div className="mt-1"># Terminal 2: Start Next.js</div>
                    <div>npm run dev</div>
                  </div>
                </div>
              )}

              <div className="mt-2 bg-white rounded p-2 border border-yellow-200">
                <p className="text-xs font-semibold text-yellow-900">Current Configuration:</p>
                <div className="mt-1 text-xs text-yellow-800 font-mono space-y-0.5">
                  <div>Frontend: {FRONTEND_URL}</div>
                  <div>API: {API_CONFIG.baseUrl}</div>
                </div>
              </div>
            </>
          )}
          <div className="mt-3 flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className={`text-xs h-7 bg-transparent ${
                isProductionError
                  ? "border-red-300 text-red-700 hover:bg-red-100"
                  : "border-yellow-300 text-yellow-700 hover:bg-yellow-100"
              }`}
              onClick={() => window.location.reload()}
            >
              Retry Connection
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-xs h-7"
              onClick={() => {
                const url = isProductionError ? "/BACKEND_DEPLOYMENT.md" : "/LOCAL_DEVELOPMENT.md"
                window.open(url, "_blank")
              }}
            >
              <span className="flex items-center gap-1">
                {isProductionError ? "Deployment" : "Setup"} Guide
                <ExternalLink className="w-3 h-3" />
              </span>
            </Button>
          </div>
          <p className={`mt-3 text-xs italic ${isProductionError ? "text-red-700" : "text-yellow-700"}`}>
            Using mock data for demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  )
}
