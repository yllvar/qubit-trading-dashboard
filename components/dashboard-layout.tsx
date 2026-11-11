"use client"

import type React from "react"

import { Header } from "./header"
import { ConnectionStatus } from "./connection-status"
import { BottomNav } from "./bottom-nav"
import { CreateBotModal } from "./create-bot-modal"
import { useState, useCallback } from "react"
import { Toaster } from "./ui/toaster"
import { useRouter } from "next/navigation"

interface DashboardLayoutProps {
  children: React.ReactNode
  botsCount?: number
  onBotCreated?: () => void
}

export function DashboardLayout({ children, botsCount = 2, onBotCreated }: DashboardLayoutProps) {
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const router = useRouter()

  const handleBotCreated = useCallback(() => {
    setCreateModalOpen(false)
    if (onBotCreated) {
      onBotCreated()
    }
    // Refresh the current page
    router.refresh()
  }, [onBotCreated, router])

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg flex flex-col">
      <Header />
      <ConnectionStatus botsCount={botsCount} />
      <main className="flex-1 overflow-y-auto pb-20">{children}</main>
      <BottomNav onCreateClick={() => setCreateModalOpen(true)} />
      <CreateBotModal open={createModalOpen} onOpenChange={setCreateModalOpen} onBotCreated={handleBotCreated} />
      <Toaster />
    </div>
  )
}
