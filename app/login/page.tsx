'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { WalletConnectButton } from '@/components/WalletConnectButton';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  // Set client-side flag to prevent hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const redirectPath = localStorage.getItem('redirectPath') || '/dashboard';
      router.push(redirectPath);
      // Clear the redirect path after using it
      localStorage.removeItem('redirectPath');
    }
  }, [isAuthenticated, router]);

  if (!isClient || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container relative flex min-h-screen flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome to Qubit Trading</h1>
          <p className="text-sm text-muted-foreground">
            Connect your wallet to access your trading dashboard
          </p>
        </div>
        
        <div className="grid gap-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Connect with
              </span>
            </div>
          </div>
          
          <div className="flex justify-center">
            <WalletConnectButton />
          </div>
        </div>
        
        <p className="px-8 text-center text-sm text-muted-foreground">
          By connecting your wallet, you agree to our{' '}
          <a href="/terms" className="underline underline-offset-4 hover:text-primary">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="/privacy" className="underline underline-offset-4 hover:text-primary">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}
