"use client"

import { useState } from "react"
import { TradeItem } from "@/components/trade-item"
import { TradeFilters } from "@/components/trade-filters"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Download } from "lucide-react"

const mockTrades = [
  {
    id: "1",
    pair: "ETH/USD",
    type: "buy" as const,
    pnl: 24.5,
    amount: "0.12 ETH",
    timestamp: "2 mins ago",
    entryPrice: 3245.5,
    exitPrice: 3312.8,
    botName: "ETH Scalper",
  },
  {
    id: "2",
    pair: "BTC/USD",
    type: "sell" as const,
    pnl: -12.3,
    amount: "0.004 BTC",
    timestamp: "15 mins ago",
    entryPrice: 68500,
    exitPrice: 68200,
    botName: "BTC Trend",
  },
  {
    id: "3",
    pair: "SOL/USD",
    type: "buy" as const,
    pnl: 8.75,
    amount: "0.5 SOL",
    timestamp: "1 hour ago",
    entryPrice: 145.2,
    exitPrice: 152.7,
    botName: "SOL Momentum",
  },
  {
    id: "4",
    pair: "ETH/USD",
    type: "buy" as const,
    pnl: 45.2,
    amount: "0.15 ETH",
    timestamp: "3 hours ago",
    entryPrice: 3180.0,
    exitPrice: 3280.0,
    botName: "ETH Scalper",
  },
  {
    id: "5",
    pair: "BTC/USD",
    type: "buy" as const,
    pnl: 125.8,
    amount: "0.01 BTC",
    timestamp: "5 hours ago",
    entryPrice: 67200,
    exitPrice: 68500,
    botName: "BTC Trend",
  },
]

export default function TradesPage() {
  const [filters, setFilters] = useState<any>({})

  return (
    <DashboardLayout botsCount={2}>
      <div className="p-4 gradient-bg">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-gray-800">Trade History</h1>
          <button className="bg-[#10b981] text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-[#059669] transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        <TradeFilters onFilterChange={setFilters} />

        <div className="space-y-3">
          {mockTrades.map((trade) => (
            <TradeItem key={trade.id} {...trade} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
