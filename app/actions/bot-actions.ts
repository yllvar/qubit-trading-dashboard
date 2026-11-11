"use server"

import { revalidatePath } from "next/cache"
import { apiClient } from "../../lib/api-client"
import type { CreateBotRequest, UpdateBotRequest } from "../../lib/api-types"

export async function fetchBots(skip = 0, limit = 100, status?: string) {
  try {
    console.log("[v0] Fetching bots with params:", { skip, limit, status })
    const response = await apiClient.getBots(skip, limit, status)
    
    if (!response.data) {
      throw new Error(response.error || 'Failed to fetch bots')
    }
    
    console.log("[v0] Successfully fetched bots:", response.data.total, "total")
    return { success: true, data: response.data }
  } catch (error) {
    console.error("[v0] Error fetching bots:", error instanceof Error ? error.message : error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Failed to fetch bots" 
    }
  }
}

export async function createBot(botData: CreateBotRequest) {
  try {
    const bot = await apiClient.createBot(botData)
    revalidatePath("/")
    return { success: true, data: bot }
  } catch (error) {
    console.error("[v0] Error creating bot:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to create bot" }
  }
}

export async function startBot(botId: string) {
  try {
    const bot = await apiClient.startBot(botId)
    revalidatePath("/")
    revalidatePath("/bots")
    return { success: true, data: bot }
  } catch (error) {
    console.error("[v0] Error starting bot:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to start bot" }
  }
}

export async function stopBot(botId: string) {
  try {
    const bot = await apiClient.stopBot(botId)
    revalidatePath("/")
    revalidatePath("/bots")
    return { success: true, data: bot }
  } catch (error) {
    console.error("[v0] Error stopping bot:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to stop bot" }
  }
}

export async function pauseBot(botId: string) {
  try {
    const bot = await apiClient.pauseBot(botId)
    revalidatePath("/")
    revalidatePath("/bots")
    return { success: true, data: bot }
  } catch (error) {
    console.error("[v0] Error pausing bot:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to pause bot" }
  }
}

export async function updateBot(botId: string, botData: UpdateBotRequest) {
  try {
    const bot = await apiClient.updateBot(botId, botData)
    revalidatePath("/")
    return { success: true, data: bot }
  } catch (error) {
    console.error("[v0] Error updating bot:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to update bot" }
  }
}

export async function deleteBot(botId: string) {
  try {
    await apiClient.deleteBot(botId)
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error deleting bot:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to delete bot" }
  }
}

export async function fetchBotStats(botId: string) {
  try {
    const stats = await apiClient.getBotStats(botId)
    return { success: true, data: stats }
  } catch (error) {
    console.error("[v0] Error fetching bot stats:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to fetch bot stats" }
  }
}

export async function fetchBotTrades(botId: string, skip = 0, limit = 100, status?: string) {
  try {
    const response = await apiClient.getBotTrades(botId, skip, limit, status)
    return { success: true, data: response }
  } catch (error) {
    console.error("[v0] Error fetching bot trades:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to fetch bot trades" }
  }
}

export async function fetchPortfolio() {
  try {
    console.log("[v0] Fetching portfolio data")
    const portfolio = await apiClient.getPortfolio()
    console.log("[v0] Successfully fetched portfolio:", portfolio)
    return { success: true, data: portfolio }
  } catch (error) {
    console.error("[v0] Error fetching portfolio:", error instanceof Error ? error.message : error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch portfolio",
      details: error instanceof Error ? error.stack : undefined,
    }
  }
}

export async function fetchUserProfile() {
  try {
    const profile = await apiClient.getUserProfile()
    return { success: true, data: profile }
  } catch (error) {
    console.error("[v0] Error fetching user profile:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to fetch user profile" }
  }
}

export async function updateUserProfile(username?: string, email?: string) {
  try {
    const profile = await apiClient.updateUserProfile({ username, email })
    revalidatePath("/settings")
    return { success: true, data: profile }
  } catch (error) {
    console.error("[v0] Error updating user profile:", error)
    return { success: false, error: error instanceof Error ? error.message : "Failed to update user profile" }
  }
}
