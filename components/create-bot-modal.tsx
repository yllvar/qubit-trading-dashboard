"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { createBot } from "@/app/actions/bot-actions"
import type { CreateBotRequest } from "@/lib/api"

interface CreateBotModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBotCreated: () => void
}

export function CreateBotModal({ open, onOpenChange, onBotCreated }: CreateBotModalProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<CreateBotRequest>({
    name: "",
    description: "",
    assets: ["BTC"],
    interval: "5m",
    allocation_usd: 1000,
    max_leverage: 3,
    risk_per_trade_pct: 2,
    llm_model: "meta-llama/Llama-3.3-70B-Instruct-Turbo-Free",
    max_concurrent_trades: 3,
    auto_restart: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await createBot(formData)
      if (result.success) {
        toast({
          title: "Bot created successfully",
          description: `${formData.name} has been created and is ready to start.`,
        })
        onBotCreated()
        onOpenChange(false)
        setFormData({
          name: "",
          description: "",
          assets: ["BTC"],
          interval: "5m",
          allocation_usd: 1000,
          max_leverage: 3,
          risk_per_trade_pct: 2,
          llm_model: "meta-llama/Llama-3.3-70B-Instruct-Turbo-Free",
          max_concurrent_trades: 3,
          auto_restart: false,
        })
      } else {
        toast({
          title: "Failed to create bot",
          description: result.error || "An error occurred",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Failed to create bot",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-11/12 max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-gray-800">Create Trading Bot</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-sm font-medium text-gray-700">
              Bot Name
            </Label>
            <Input
              id="name"
              placeholder="e.g. ETH Scalper"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="description" className="text-sm font-medium text-gray-700">
              Description
            </Label>
            <Input
              id="description"
              placeholder="Strategy description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="mt-1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="asset" className="text-sm font-medium text-gray-700">
                Trading Pair
              </Label>
              <Select
                value={formData.assets[0]}
                onValueChange={(value) => setFormData({ ...formData, assets: [value] })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BTC">BTC/USD</SelectItem>
                  <SelectItem value="ETH">ETH/USD</SelectItem>
                  <SelectItem value="SOL">SOL/USD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="interval" className="text-sm font-medium text-gray-700">
                Interval
              </Label>
              <Select
                value={formData.interval}
                onValueChange={(value) => setFormData({ ...formData, interval: value })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1m">1 minute</SelectItem>
                  <SelectItem value="5m">5 minutes</SelectItem>
                  <SelectItem value="15m">15 minutes</SelectItem>
                  <SelectItem value="1h">1 hour</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="allocation" className="text-sm font-medium text-gray-700">
                Allocation (USD)
              </Label>
              <Input
                id="allocation"
                type="number"
                min="1"
                value={formData.allocation_usd}
                onChange={(e) => setFormData({ ...formData, allocation_usd: Number.parseFloat(e.target.value) })}
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="leverage" className="text-sm font-medium text-gray-700">
                Max Leverage
              </Label>
              <Input
                id="leverage"
                type="number"
                min="1"
                max="10"
                value={formData.max_leverage}
                onChange={(e) => setFormData({ ...formData, max_leverage: Number.parseFloat(e.target.value) })}
                required
                className="mt-1"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#10b981] hover:bg-[#059669]" disabled={loading}>
              {loading ? "Creating..." : "Create Bot"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
