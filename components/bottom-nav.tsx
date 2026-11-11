"use client"

import { Home, Bot, Plus, ArrowLeftRight, Settings } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"

interface BottomNavProps {
  onCreateClick: () => void
}

export function BottomNav({ onCreateClick }: BottomNavProps) {
  const pathname = usePathname()
  const router = useRouter()

  const tabs = [
    { id: "dashboard", path: "/", icon: Home, label: "Dashboard" },
    { id: "bots", path: "/bots", icon: Bot, label: "Bots" },
    { id: "create", path: "#", icon: Plus, label: "Create" },
    { id: "trades", path: "/trades", icon: ArrowLeftRight, label: "Trades" },
    { id: "settings", path: "/settings", icon: Settings, label: "Settings" },
  ]

  return (
    <footer className="bg-white border-t border-gray-200 flex justify-around items-center py-3 fixed bottom-0 w-full max-w-md z-20">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = pathname === tab.path
        const isCreate = tab.id === "create"

        if (isCreate) {
          return (
            <button key={tab.id} onClick={onCreateClick} className="flex flex-col items-center text-[#10b981]">
              <div className="bg-[#10b981] text-white p-2 rounded-xl -mt-6 shadow-lg hover:bg-[#059669] transition-colors">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs mt-1">{tab.label}</span>
            </button>
          )
        }

        return (
          <button
            key={tab.id}
            onClick={() => router.push(tab.path)}
            className={`flex flex-col items-center transition-colors ${
              isActive ? "text-[#10b981]" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs mt-1">{tab.label}</span>
          </button>
        )
      })}
    </footer>
  )
}
