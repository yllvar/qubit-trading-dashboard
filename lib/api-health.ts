// API health check utility
import { apiClient } from "./api-client"

export interface ApiHealthStatus {
  isConnected: boolean
  message: string
  lastChecked: Date
  responseTime?: number
  version?: string
}

class ApiHealthChecker {
  private status: ApiHealthStatus = {
    isConnected: false,
    message: "Not checked yet",
    lastChecked: new Date(),
  }

  private listeners: Set<(status: ApiHealthStatus) => void> = new Set()

  async checkHealth(): Promise<ApiHealthStatus> {
    const startTime = Date.now()
    
    try {
      const response = await apiClient.request<{ status: string; version?: string }>('GET', '/health')
      const responseTime = Date.now() - startTime
      
      if (!response.data) {
        throw new Error(response.error || 'No data received from health check')
      }
      
      this.status = {
        isConnected: response.data.status === 'ok',
        message: 'API is connected',
        lastChecked: new Date(),
        responseTime,
        version: response.data.version
      }
    } catch (error) {
      this.status = {
        isConnected: false,
        message: error instanceof Error ? error.message : 'API connection failed',
        lastChecked: new Date(),
      }
    }
    
    this.listeners.forEach((listener) => listener(this.status))

    return this.status
  }

  getStatus(): ApiHealthStatus {
    return this.status
  }

  subscribe(listener: (status: ApiHealthStatus) => void) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  startPeriodicCheck(intervalMs = 30000) {
    // Initial check
    this.checkHealth()

    // Periodic checks
    const interval = setInterval(() => {
      this.checkHealth()
    }, intervalMs)

    return () => clearInterval(interval)
  }
}

export const apiHealthChecker = new ApiHealthChecker()
