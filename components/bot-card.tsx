"use client"

import type { Bot } from "@/lib/api"
import { Button } from "@/components/ui/button"

interface BotCardProps {
  bot: Bot
  onStop: (botId: string) => void
  onPause: (botId: string) => void
  onResume: (botId: string) => void
  onDetails: (botId: string) => void
  showExtendedStats?: boolean
}

export function BotCard({ bot, onStop, onPause, onResume, onDetails, showExtendedStats = false }: BotCardProps) {
  const statusColors = {
    running: "bg-green-100 text-green-800",
    paused: "bg-yellow-100 text-yellow-800",
    stopped: "bg-red-100 text-red-800",
    error: "bg-red-100 text-red-800",
  }

  const borderColors = {
    running: "border-l-green-500",
    paused: "border-l-yellow-500",
    stopped: "border-l-red-500",
    error: "border-l-red-500",
  }

  const winRate = bot.total_trades > 0 ? ((bot.winning_trades / bot.total_trades) * 100).toFixed(0) : 0

  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-gray-200 p-4 transition-all hover:-translate-y-1 hover:shadow-md border-l-4 ${borderColors[bot.status]}`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-800">{bot.name}</h3>
            <span className={`text-xs px-2 py-1 rounded-full capitalize ${statusColors[bot.status]}`}>
              {bot.status}
            </span>
          </div>
          <p className="text-xs text-gray-500 mb-2">{bot.description || "No description"}</p>

          {showExtendedStats ? (
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xs text-gray-500">PnL</p>
                <p className={`text-sm font-semibold ${bot.total_pnl_usd >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {bot.total_pnl_usd >= 0 ? "+" : ""}${bot.total_pnl_usd.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Win Rate</p>
                <p className="text-sm font-semibold text-gray-800">{winRate}%</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Trades</p>
                <p className="text-sm font-semibold text-gray-800">{bot.total_trades}</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-xs text-gray-500">PnL</p>
                <p className={`text-sm font-semibold ${bot.total_pnl_usd >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {bot.total_pnl_usd >= 0 ? "+" : ""}${bot.total_pnl_usd.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Trades</p>
                <p className="text-sm font-semibold text-gray-800">{bot.total_trades}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showExtendedStats && (
        <div className="flex justify-between items-center pt-3 mb-3 border-t border-gray-100">
          <div className="text-xs text-gray-500">
            <span>{bot.assets.join(", ")}</span>
            <span className="mx-2">•</span>
            <span>{bot.interval} intervals</span>
          </div>
        </div>
      )}

      <div className="flex justify-between gap-2">
        <Button
          size="sm"
          variant="outline"
          className="bg-red-100 text-red-700 border-0 hover:bg-red-200 text-xs font-medium px-3 py-1.5 rounded-lg"
          onClick={() => onStop(bot.id)}
          disabled={bot.status === "stopped"}
        >
          Stop
        </Button>
        {bot.status === "running" ? (
          <Button
            size="sm"
            variant="outline"
            className="bg-gray-100 text-gray-700 border-0 hover:bg-gray-200 text-xs font-medium px-3 py-1.5 rounded-lg"
            onClick={() => onPause(bot.id)}
          >
            Pause
          </Button>
        ) : bot.status === "paused" ? (
          <Button
            size="sm"
            variant="outline"
            className="bg-green-100 text-green-700 border-0 hover:bg-green-200 text-xs font-medium px-3 py-1.5 rounded-lg"
            onClick={() => onResume(bot.id)}
          >
            Resume
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="bg-green-100 text-green-700 border-0 hover:bg-green-200 text-xs font-medium px-3 py-1.5 rounded-lg"
            onClick={() => onResume(bot.id)}
            disabled={bot.status === "stopped"}
          >
            Start
          </Button>
        )}
        <Button
          size="sm"
          className="bg-[#10b981] text-white hover:bg-[#059669] text-xs font-medium px-3 py-1.5 rounded-lg"
          onClick={() => onDetails(bot.id)}
        >
          {showExtendedStats ? "Manage" : "Details"}
        </Button>
      </div>
    </div>
  )
}
