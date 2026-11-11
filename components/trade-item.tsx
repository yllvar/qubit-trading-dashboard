"use client"

import { ArrowUp, ArrowDown } from "lucide-react"

interface TradeItemProps {
  pair: string
  type: "buy" | "sell"
  pnl: number
  amount: string
  timestamp: string
  entryPrice?: number
  exitPrice?: number
  botName?: string
}

export function TradeItem({ pair, type, pnl, amount, timestamp, entryPrice, exitPrice, botName }: TradeItemProps) {
  const isProfit = pnl >= 0

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isProfit ? "bg-green-100" : "bg-red-100"
            }`}
          >
            {isProfit ? <ArrowUp className="w-5 h-5 text-green-600" /> : <ArrowDown className="w-5 h-5 text-red-600" />}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">{pair}</h3>
            <p className="text-xs text-gray-500">
              {botName && `${botName} • `}
              {timestamp}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className={`text-sm font-semibold ${isProfit ? "text-green-600" : "text-red-600"}`}>
            {isProfit ? "+" : ""}${pnl.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500">{amount}</p>
        </div>
      </div>
      {entryPrice && exitPrice && (
        <div className="grid grid-cols-3 gap-4 text-center text-xs pt-2 border-t border-gray-100">
          <div>
            <p className="text-gray-500">Entry</p>
            <p className="font-medium">${entryPrice.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-gray-500">Exit</p>
            <p className="font-medium">${exitPrice.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-gray-500">Size</p>
            <p className="font-medium">{amount}</p>
          </div>
        </div>
      )}
    </div>
  )
}
