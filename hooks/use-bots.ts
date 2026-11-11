"use client"

import { useState, useEffect } from "react"
import { fetchBots, fetchBotStats, fetchBotTrades } from "@/app/actions/bot-actions"
import type { Bot, BotStats, Trade } from "@/lib/api"

export function useBots(autoRefresh = false, refreshInterval = 30000) {
  const [bots, setBots] = useState<Bot[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadBots = async () => {
    setLoading(true)
    setError(null)
    const result = await fetchBots()
    if (result.success && result.data) {
      setBots(result.data.bots)
    } else {
      setError(result.error || "Failed to load bots")
    }
    setLoading(false)
  }

  useEffect(() => {
    loadBots()

    if (autoRefresh) {
      const interval = setInterval(loadBots, refreshInterval)
      return () => clearInterval(interval)
    }
  }, [autoRefresh, refreshInterval])

  return { bots, loading, error, refetch: loadBots }
}

export function useBotStats(botId: string | null) {
  const [stats, setStats] = useState<BotStats | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!botId) return

    const loadStats = async () => {
      setLoading(true)
      setError(null)
      const result = await fetchBotStats(botId)
      if (result.success && result.data) {
        setStats(result.data)
      } else {
        setError(result.error || "Failed to load stats")
      }
      setLoading(false)
    }

    loadStats()
  }, [botId])

  return { stats, loading, error }
}

export function useBotTrades(botId: string | null, skip = 0, limit = 100) {
  const [trades, setTrades] = useState<Trade[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!botId) return

    const loadTrades = async () => {
      setLoading(true)
      setError(null)
      const result = await fetchBotTrades(botId, skip, limit)
      if (result.success && result.data) {
        setTrades(result.data.trades)
        setTotal(result.data.total)
      } else {
        setError(result.error || "Failed to load trades")
      }
      setLoading(false)
    }

    loadTrades()
  }, [botId, skip, limit])

  return { trades, total, loading, error }
}
