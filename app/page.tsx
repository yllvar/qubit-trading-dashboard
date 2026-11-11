"use client"

import { useState, useEffect } from "react"
import { BotCard } from "@/components/bot-card"
import { RecentTrades } from "@/components/recent-trades"
import { PortfolioCard } from "@/components/portfolio-card"
import { QuickActions } from "@/components/quick-actions"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ApiErrorBanner } from "@/components/api-error-banner"
import { fetchBots, fetchPortfolio, startBot, stopBot, pauseBot } from "@/app/actions/bot-actions"
import type { Bot, Portfolio } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const [bots, setBots] = useState<Bot[]>([])
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [loading, setLoading] = useState(true)
  const [apiConnected, setApiConnected] = useState(true)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    const [botsResult, portfolioResult] = await Promise.all([fetchBots(0, 10), fetchPortfolio()])

    const isConnected = botsResult.success || portfolioResult.success
    setApiConnected(isConnected)

    if (botsResult.success && botsResult.data) {
      setBots(botsResult.data.bots)
    } else {
      console.log("[v0] Using mock bot data - API unavailable")
      // Fallback to mock data if API fails
      setBots([
        {
          id: "1",
          user_id: "demo",
          name: "ETH Scalper",
          description: "Momentum Strategy",
          status: "running" as const,
          assets: ["ETH"],
          interval: "5m",
          allocation_usd: 1000,
          max_leverage: 3,
          risk_per_trade_pct: 2,
          llm_model: "gpt-4",
          auto_restart: true,
          max_concurrent_trades: 3,
          total_trades: 42,
          winning_trades: 28,
          losing_trades: 14,
          total_pnl_usd: 124.5,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: "2",
          user_id: "demo",
          name: "BTC Trend",
          description: "Mean Reversion",
          status: "paused" as const,
          assets: ["BTC"],
          interval: "15m",
          allocation_usd: 2000,
          max_leverage: 2,
          risk_per_trade_pct: 1.5,
          llm_model: "gpt-4",
          auto_restart: false,
          max_concurrent_trades: 2,
          total_trades: 18,
          winning_trades: 8,
          losing_trades: 10,
          total_pnl_usd: -42.3,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
    }

    if (portfolioResult.success && portfolioResult.data) {
      setPortfolio(portfolioResult.data)
    } else {
      console.log("[v0] Using mock portfolio data - API unavailable")
      setPortfolio({
        total_value_usd: 12458.32,
        total_pnl_usd: 292.18,
        total_pnl_pct: 2.4,
        active_bots: 2,
        total_trades: 60,
        winning_trades: 36,
        losing_trades: 24,
        win_rate: 60,
      })
    }

    setLoading(false)
  }

  const handleBotAction = async (botId: string, action: "stop" | "pause" | "resume") => {
    let result
    if (action === "stop") {
      result = await stopBot(botId)
    } else if (action === "pause") {
      result = await pauseBot(botId)
    } else {
      result = await startBot(botId)
    }

    if (result.success && result.data) {
      setBots((prevBots) => prevBots.map((bot) => (bot.id === botId ? result.data! : bot)))
      toast({
        title: "Bot status updated",
        description: `Bot is now ${result.data.status}`,
      })
      // Reload portfolio data after bot status change
      loadData()
    } else {
      toast({
        title: "Failed to update bot",
        description: result.error || "An error occurred",
        variant: "destructive",
      })
    }
  }

  const runningBots = bots.filter((bot) => bot.status === "running").length

  return (
    <DashboardLayout botsCount={runningBots} onBotCreated={loadData}>
      {!apiConnected && <ApiErrorBanner />}

      <div className="p-4 gradient-bg">
        <PortfolioCard
          value={portfolio?.total_value_usd || 0}
          changePercent={portfolio?.total_pnl_pct || 0}
          changeAmount={portfolio?.total_pnl_usd || 0}
        />

        {/* Active Bots */}
        <section className="mb-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-gray-800">Active Bots</h2>
            <button onClick={() => router.push("/bots")} className="text-xs text-[#10b981] font-medium hover:underline">
              View All
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading bots...</div>
          ) : bots.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No bots yet. Create your first bot!</div>
          ) : (
            <div className="space-y-3">
              {bots.slice(0, 2).map((bot) => (
                <BotCard
                  key={bot.id}
                  bot={bot}
                  onStop={(id) => handleBotAction(id, "stop")}
                  onPause={(id) => handleBotAction(id, "pause")}
                  onResume={(id) => handleBotAction(id, "resume")}
                  onDetails={(id) => console.log("View details for bot:", id)}
                />
              ))}
            </div>
          )}
        </section>

        <QuickActions onCreateBot={() => {}} onAddExchange={() => {}} />

        <RecentTrades />
      </div>
    </DashboardLayout>
  )
}
