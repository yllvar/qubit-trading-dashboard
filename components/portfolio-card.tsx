"use client"

import { TrendingUp } from "lucide-react"

interface PortfolioCardProps {
  value: number
  changePercent: number
  changeAmount: number
}

export function PortfolioCard({ value, changePercent, changeAmount }: PortfolioCardProps) {
  const isPositive = changeAmount >= 0

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-4 transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-gray-800">Portfolio Value</h2>
        <button className="text-xs text-[#10b981] font-medium hover:underline">View Details</button>
      </div>
      <div className="text-center mb-4">
        <h2 className="text-3xl font-bold text-gray-800">${value.toFixed(2)}</h2>
        <p className={`text-xs mt-1 ${isPositive ? "text-green-500" : "text-red-500"}`}>
          {isPositive ? "+" : ""}
          {changePercent.toFixed(1)}% (${Math.abs(changeAmount).toFixed(2)}) today
        </p>
      </div>
      <div className="h-24 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
        <TrendingUp className="w-8 h-8" />
      </div>
    </section>
  )
}
