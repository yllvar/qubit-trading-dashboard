// Common API types and interfaces

export interface CreateBotRequest {
  name: string
  description?: string
  strategy: string
  config: Record<string, any>
  is_active?: boolean
}

export interface UpdateBotRequest extends Partial<CreateBotRequest> {
  id: string
}

export interface Bot {
  id: string
  name: string
  description?: string
  strategy: string
  config: Record<string, any>
  status: 'active' | 'paused' | 'stopped' | 'error'
  created_at: string
  updated_at: string
  user_id: string
}

export interface Trade {
  id: string
  bot_id: string
  symbol: string
  side: 'buy' | 'sell'
  price: number
  quantity: number
  status: 'open' | 'closed' | 'canceled'
  created_at: string
  updated_at: string
  closed_at?: string
  pnl?: number
}

export interface UserProfile {
  id: string
  wallet_address: string
  email?: string
  username?: string
  created_at: string
  updated_at: string
}

export interface Portfolio {
  total_value: number
  available_balance: number
  invested_amount: number
  pnl: number
  pnl_percentage: number
  assets: Array<{
    symbol: string
    amount: number
    current_price: number
    value: number
    pnl: number
    pnl_percentage: number
  }>
}

export interface ApiResponse<T> {
  data: T | null
  error: string | null
  status: number
}

// Auth related types
export interface NonceResponse {
  nonce: string
  message: string
}

export interface AuthResponse {
  access_token: string
  refresh_token: string
  token_type: string
}

// Bot statistics
export interface BotStats {
  bot_id: string
  total_trades: number
  winning_trades: number
  losing_trades: number
  win_rate: number
  total_pnl: number
  pnl_percentage: number
  average_trade_duration: number
  last_trade_at?: string
}

// Paginated response
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  size: number
  pages: number
}

// Error response
export interface ErrorResponse {
  detail: string | { [key: string]: string[] } | string[]
  message?: string
  status_code: number
}
