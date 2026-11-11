"use client"

import { Moon, Sun } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#10b981] rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">Q</span>
        </div>
        <h1 className="text-lg font-semibold text-gray-800">Qubit</h1>
        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">PROD</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors"
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <div className="relative">
          <div className="rounded-full w-9 h-9 bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center text-white font-semibold text-sm border-2 border-[#10b981]">
            QU
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
        </div>
      </div>
    </header>
  )
}
