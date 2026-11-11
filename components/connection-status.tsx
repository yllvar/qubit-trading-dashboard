"use client"

import { useEffect, useState } from "react"
import { apiHealthChecker, type ApiHealthStatus } from "@/lib/api-health"
import { AlertCircle, CheckCircle, Wifi, WifiOff } from "lucide-react"

export function ConnectionStatus({ botsCount = 0 }: { botsCount?: number }) {
  const [healthStatus, setHealthStatus] = useState<ApiHealthStatus>({
    isConnected: false,
    message: "Checking...",
    lastChecked: new Date(),
  })

  useEffect(() => {
    // Initial health check
    apiHealthChecker.checkHealth()

    // Subscribe to health status updates
    const unsubscribe = apiHealthChecker.subscribe(setHealthStatus)

    // Start periodic health checks every 30 seconds
    const stopPeriodicCheck = apiHealthChecker.startPeriodicCheck(30000)

    return () => {
      unsubscribe()
      stopPeriodicCheck()
    }
  }, [])

  const isConnected = healthStatus.isConnected

  return (
    <div className="px-4 py-2 bg-white border-b border-gray-200">
      <div className="flex justify-between items-center">
        {/* Left side - API Connection Status */}
        <div className="flex items-center gap-2">
          {isConnected ? (
            <>
              <CheckCircle className="w-4 h-4 text-green-500" />
              <p className="text-xs font-medium text-gray-700">API Connected</p>
            </>
          ) : (
            <>
              <AlertCircle className="w-4 h-4 text-red-500" />
              <p className="text-xs font-medium text-red-600">API Disconnected</p>
            </>
          )}
        </div>

        {/* Right side - Status Details */}
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            {isConnected ? <Wifi className="w-3 h-3 text-green-500" /> : <WifiOff className="w-3 h-3 text-red-500" />}
            <span className={isConnected ? "text-green-600" : "text-red-600"}>{isConnected ? "Live" : "Offline"}</span>
          </div>
          <span className="text-gray-300">•</span>
          <span>Bots: {botsCount}</span>
          {healthStatus.responseTime && (
            <>
              <span className="text-gray-300">•</span>
              <span>{healthStatus.responseTime}ms</span>
            </>
          )}
        </div>
      </div>

      {/* Error message when disconnected */}
      {!isConnected && (
        <div className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded">
          <p className="font-medium">Connection Error:</p>
          <p className="mt-1 text-red-500">{healthStatus.message}</p>
        </div>
      )}
    </div>
  )
}
