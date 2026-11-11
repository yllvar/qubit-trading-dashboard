"use client"

import { useState, useEffect } from "react"
import { BotCard } from "@/components/bot-card"
import { BotFilter } from "@/components/bot-filter"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ApiErrorBanner } from "@/components/api-error-banner"
import { fetchBots, startBot, stopBot, pauseBot } from "@/app/actions/bot-actions"
import type { Bot } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { Plus } from "lucide-react"

export default function BotsPage() {
  const [bots, setBots] = useState<Bot[]>([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState("all")
  const [apiConnected, setApiConnected] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    loadBots()
  }, [activeFilter])

  const loadBots = async () => {
    setLoading(true)
    const statusFilter = activeFilter === "all" ? undefined : activeFilter
    const result = await fetchBots(0, 100, statusFilter)

    setApiConnected(result.success)

    if (result.success && result.data) {
      setBots(result.data.bots)
    } else {
      console.log("[v0] Using mock bot data - API unavailable")
      // Fallback to mock data
      setBots([
        {
          id: "1",
          user_id: "demo",
          name: "ETH Momentum Pro",
          description: "Momentum strategy with 5m intervals",
          status: "running" as const,
          assets: ["ETH/USD"],
          interval: "5m",
          allocation_usd: 1000,
          max_leverage: 3,
          risk_per_trade_pct: 2,
          llm_model: "gpt-4",
          auto_restart: true,
          max_concurrent_trades: 3,
          total_trades: 56,
          winning_trades: 38,
          losing_trades: 18,
          total_pnl_usd: 324.15,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: "2",
          user_id: "demo",
          name: "BTC Trend",
          description: "Mean Reversion",
          status: "paused" as const,
          assets: ["BTC/USD"],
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
        {
          id: "3",
          user_id: "demo",
          name: "SOL Scalper",
          description: "High-frequency scalping strategy",
          status: "stopped" as const,
          assets: ["SOL/USD"],
          interval: "1m",
          allocation_usd: 500,
          max_leverage: 5,
          risk_per_trade_pct: 1,
          llm_model: "gpt-4",
          auto_restart: false,
          max_concurrent_trades: 5,
          total_trades: 124,
          winning_trades: 82,
          losing_trades: 42,
          total_pnl_usd: 156.8,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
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
    <DashboardLayout botsCount={runningBots} onBotCreated={loadBots}>
      {!apiConnected && <ApiErrorBanner />}

      <div className="p-4 gradient-bg">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-gray-800">Trading Bots</h1>
          <button className="bg-[#10b981] text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-[#059669] transition-colors">
            <Plus className="w-4 h-4" />
            Create Bot
          </button>
        </div>

        <BotFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />

        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading bots...</div>
        ) : bots.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            {activeFilter === "all" ? "No bots yet. Create your first bot!" : `No ${activeFilter} bots found.`}
          </div>
        ) : (
          <div className="space-y-4">
            {bots.map((bot) => (
              <BotCard
                key={bot.id}
                bot={bot}
                onStop={(id) => handleBotAction(id, "stop")}
                onPause={(id) => handleBotAction(id, "pause")}
                onResume={(id) => handleBotAction(id, "resume")}
                onDetails={(id) => console.log("View details for bot:", id)}
                showExtendedStats
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
