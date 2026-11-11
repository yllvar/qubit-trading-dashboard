'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { isAuthenticated, walletAddress } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Portfolio Summary Card */}
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Portfolio Value</h2>
          <p className="mt-2 text-2xl font-bold">$0.00</p>
          <p className="text-sm text-muted-foreground">+$0.00 (0.00%) Today</p>
        </div>

        {/* Active Bots Card */}
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Active Bots</h2>
          <p className="mt-2 text-2xl font-bold">0</p>
          <p className="text-sm text-muted-foreground">No active trading bots</p>
        </div>

        {/* Recent Trades Card */}
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Recent Trades</h2>
          <p className="mt-2 text-sm text-muted-foreground">No recent trades</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-xl font-semibold">Your Bots</h2>
        <div className="rounded-lg border p-4 text-center">
          <p className="text-muted-foreground">No trading bots found</p>
          <button className="mt-4 rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90">
            Create New Bot
          </button>
        </div>
      </div>
    </div>
  );
}
