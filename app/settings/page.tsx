"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Switch } from "@/components/ui/switch"
import { useState, useEffect } from "react"
import { fetchUserProfile } from "@/app/actions/bot-actions"
import type { UserProfile } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    setLoading(true)
    const result = await fetchUserProfile()
    if (result.success && result.data) {
      setProfile(result.data)
    } else {
      // Fallback to mock profile
      setProfile({
        id: "demo",
        wallet_address: "0x29F9...2f1A",
        username: null,
        email: null,
        max_concurrent_bots: 10,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
    }
    setLoading(false)
  }

  return (
    <DashboardLayout botsCount={2}>
      <div className="p-4 gradient-bg">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Settings</h1>

        {/* Profile Section */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-4">
          <h2 className="font-semibold text-gray-800 mb-4">Profile</h2>
          {loading ? (
            <div className="text-center py-4 text-gray-500">Loading profile...</div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="rounded-full w-15 h-15 bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center text-white font-semibold text-lg border-2 border-[#10b981]">
                  {profile?.username ? profile.username.substring(0, 2).toUpperCase() : "QU"}
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    {profile?.username || profile?.wallet_address || "Unknown"}
                  </p>
                  <p className="text-sm text-gray-500">{profile?.email || "Connected with MetaMask"}</p>
                </div>
              </div>
              <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                Edit Profile
              </button>
            </div>
          )}
        </section>

        {/* Exchange Connections */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-800">Exchange Connections</h2>
            <button className="text-[#10b981] text-sm font-medium hover:underline">Add Exchange</button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Hyperliquid</p>
                  <p className="text-xs text-gray-500">Connected</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-500">Live</span>
              </div>
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-4">
          <h2 className="font-semibold text-gray-800 mb-4">Preferences</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-800">Dark Mode</p>
                <p className="text-xs text-gray-500">Switch to dark theme</p>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-800">Notifications</p>
                <p className="text-xs text-gray-500">Trade alerts and updates</p>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="bg-white rounded-2xl shadow-sm border border-red-200 p-4">
          <h2 className="font-semibold text-red-700 mb-4">Danger Zone</h2>
          <div className="space-y-3">
            <button className="w-full bg-red-50 text-red-700 py-3 rounded-lg font-medium border border-red-200 hover:bg-red-100 transition-colors">
              Stop All Bots
            </button>
            <button className="w-full bg-red-50 text-red-700 py-3 rounded-lg font-medium border border-red-200 hover:bg-red-100 transition-colors">
              Clear All Data
            </button>
            <button className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
              Disconnect Wallet
            </button>
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}
