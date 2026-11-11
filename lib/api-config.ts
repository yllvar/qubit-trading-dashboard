// API Configuration with environment-based settings

const normalizeApiUrl = (url: string): string => {
  // Remove trailing slashes
  let normalized = url.replace(/\/+$/, "")

  // Add /api/v1 if not already present
  if (!normalized.endsWith("/api/v1")) {
    normalized = `${normalized}/api/v1`
  }

  return normalized
}

const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export const API_CONFIG = {
  baseUrl: normalizeApiUrl(rawApiUrl),
  timeout: 30000, // 30 seconds
  retryAttempts: 3,
  retryDelay: 1000, // 1 second
}

export const ENVIRONMENT = process.env.NEXT_PUBLIC_APP_ENV || "development"
export const FRONTEND_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000"

export const isDevelopment = ENVIRONMENT === "development"
export const isStaging = ENVIRONMENT === "staging"
export const isProduction = ENVIRONMENT === "production"

export const isLocalhostInProduction =
  isProduction && (API_CONFIG.baseUrl.includes("localhost") || API_CONFIG.baseUrl.includes("127.0.0.1"))

// CORS configuration for development
export const CORS_CONFIG = {
  credentials: "include" as RequestCredentials,
  mode: "cors" as RequestMode,
}

// Logging configuration
export const LOGGING = {
  enableDebugLogs: isDevelopment,
  enableErrorLogs: true,
  enablePerformanceLogs: isDevelopment,
}

if (typeof window !== "undefined" && LOGGING.enableDebugLogs) {
  console.log("[v0] API Configuration:", {
    baseUrl: API_CONFIG.baseUrl,
    environment: ENVIRONMENT,
    frontendUrl: FRONTEND_URL,
    isLocalhostInProduction,
  })
}
