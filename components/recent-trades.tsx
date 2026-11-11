"use client"

import { ArrowUpIcon, ArrowDownIcon } from "lucide-react"

const mockTrades = [
  {
    id: "1",
    pair: "ETH/USD",
    direction: "up" as const,
    pnl: 24.5,
    amount: "0.12 ETH",
    time: "2 mins ago",
  },
  {
    id: "2",
    pair: "BTC/USD",
    direction: "down" as const,
    pnl: -12.3,
    amount: "0.004 BTC",
    time: "15 mins ago",
  },
  {
    id: "3",
    pair: "SOL/USD",
    direction: "up" as const,
    pnl: 8.75,
    amount: "0.5 SOL",
    time: "1 hour ago",
  },
]

export function RecentTrades() {
  return (
    <section>
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-gray-800">Recent Trades</h2>
        <button className="text-xs text-[#10b981] font-medium">View All</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {mockTrades.map((trade, index) => (
          <div key={trade.id} className={`p-3 ${index !== mockTrades.length - 1 ? "border-b border-gray-100" : ""}`}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span
                  className={`${trade.direction === "up" ? "text-green-500 bg-green-100" : "text-red-500 bg-red-100"} p-1 rounded`}
                >
                  {trade.direction === "up" ? (
                    <ArrowUpIcon className="w-3 h-3" />
                  ) : (
                    <ArrowDownIcon className="w-3 h-3" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{trade.pair}</p>
                  <p className="text-xs text-gray-500">{trade.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-medium ${trade.pnl >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {trade.pnl >= 0 ? "+" : ""}${Math.abs(trade.pnl).toFixed(2)}
                </p>
                <p className="text-xs text-gray-500">{trade.amount}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
