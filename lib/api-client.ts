// API client for FastAPI backend
import { API_CONFIG, CORS_CONFIG, LOGGING } from "./api-config"

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

interface ApiResponse<T> {
  data: T | null
  error: string | null
  status: number
}

export class ApiClient {
  private static instance: ApiClient
  private baseUrl: string
  private token: string | null = null

  private constructor() {
    this.baseUrl = API_CONFIG.baseUrl
  }

  public static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient()
    }
    return ApiClient.instance
  }

  public setToken(token: string | null): void {
    this.token = token
  }

  public getToken(): string | null {
    // Try to get token from localStorage if not set
    if (!this.token && typeof window !== 'undefined') {
      this.token = localStorage.getItem('access_token')
    }
    return this.token
  }

  public isAuthenticated(): boolean {
    return !!this.getToken()
  }

  public clearToken(): void {
    this.token = null
  }

  public async request<T>(
    method: HttpMethod,
    endpoint: string,
    data?: any,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    }

    // Only add Authorization header if token exists
    const token = this.getToken()
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const config: RequestInit = {
      method,
      headers,
      ...CORS_CONFIG,
      ...options,
    }

    if (data) {
      config.body = JSON.stringify(data)
    }

    if (LOGGING.enableDebugLogs) {
      console.log(`[API] ${method} ${url}`, { data, options })
    }

    try {
      const startTime = Date.now()
      const response = await fetch(url, config)
      const responseTime = Date.now() - startTime
      
      if (LOGGING.enablePerformanceLogs) {
        console.log(`[API] ${method} ${url} - ${response.status} (${responseTime}ms)`)
      }

      const responseData = await this.parseResponse<T>(response)
      
      if (!response.ok) {
        return {
          data: null,
          error: responseData?.message || `HTTP ${response.status}: ${response.statusText}`,
          status: response.status
        }
      }

      return {
        data: responseData as T,
        error: null,
        status: response.status
      }
    } catch (error) {
      console.error(`[API] Request failed: ${method} ${endpoint}`, error)
      return {
        data: null,
        error: error instanceof Error ? error.message : 'An unknown error occurred',
        status: 0
      }
    }
  }

  private async parseResponse<T>(response: Response): Promise<any> {
    const contentType = response.headers.get('content-type')
    
    try {
      if (contentType?.includes('application/json')) {
        const data = await response.json()
        if (LOGGING.enableDebugLogs) {
          console.log('[API] Response:', data)
        }
        return data
      }
      
      const text = await response.text()
      if (LOGGING.enableDebugLogs) {
        console.log('[API] Non-JSON Response:', text.substring(0, 200) + (text.length > 200 ? '...' : ''))
      }
      return text
    } catch (error) {
      if (LOGGING.enableErrorLogs) {
        console.error('[API] Failed to parse response:', error)
      }
      throw error
    }
  }

  // Auth endpoints
  public async getNonce(walletAddress: string) {
    return this.request<{ nonce: string; message: string }>(
      'POST',
      '/auth/nonce',
      { wallet_address: walletAddress }
    )
  }

  public async verifySignature(walletAddress: string, signature: string, message: string) {
    return this.request<{ access_token: string; refresh_token: string; token_type: string }>(
      'POST',
      '/auth/verify',
      { wallet_address: walletAddress, signature, message }
    )
  }

  // Bot endpoints
  public async getBots(skip = 0, limit = 100, status?: string) {
    const params = new URLSearchParams()
    params.append('skip', skip.toString())
    params.append('limit', limit.toString())
    if (status) {
      params.append('status', status)
    }
    return this.request<{ bots: any[]; total: number }>('GET', `/bots?${params.toString()}`)
  }

  public async getBot(botId: string) {
    return this.request<any>('GET', `/bots/${botId}`)
  }

  public async createBot(botData: any) {
    return this.request<any>('POST', '/bots', botData)
  }

  public async updateBot(botId: string, botData: any) {
    return this.request<any>('PUT', `/bots/${botId}`, botData)
  }

  public async startBot(botId: string) {
    return this.request<any>('POST', `/bots/${botId}/start`)
  }

  public async stopBot(botId: string) {
    return this.request<any>('POST', `/bots/${botId}/stop`)
  }

  public async pauseBot(botId: string) {
    return this.request<any>('POST', `/bots/${botId}/pause`)
  }

  public async deleteBot(botId: string) {
    return this.request<void>('DELETE', `/bots/${botId}`)
  }

  public async getBotStats(botId: string) {
    return this.request<any>('GET', `/bots/${botId}/stats`)
  }

  public async getBotTrades(botId: string, skip = 0, limit = 100, status?: string) {
    const params = new URLSearchParams()
    params.append('skip', skip.toString())
    params.append('limit', limit.toString())
    if (status) {
      params.append('status', status)
    }
    return this.request<{ trades: any[]; total: number }>(
      'GET',
      `/bots/${botId}/trades?${params.toString()}`
    )
  }

  // User endpoints
  public async getUserProfile() {
    return this.request<any>('GET', '/user/me')
  }

  public async updateUserProfile(data: { username?: string; email?: string }) {
    return this.request<any>('PUT', '/user/me', data)
  }

  public async getPortfolio() {
    return this.request<any>('GET', '/user/portfolio')
  }
}

export const apiClient = ApiClient.getInstance()
