'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';

interface AuthContextType {
  isAuthenticated: boolean;
  walletAddress: string | null;
  login: (address: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [isInitialized, setIsInitialized] = useState(false);

  // Check authentication state on mount
  useEffect(() => {
    const checkAuth = () => {
      try {
        const address = localStorage.getItem('walletAddress');
        const token = localStorage.getItem('access_token');
        
        if (address && token) {
          setWalletAddress(address);
          apiClient.setToken(token);
        }
      } catch (error) {
        console.error('Error checking auth state:', error);
      } finally {
        setIsInitialized(true);
      }
    };
    
    checkAuth();
  }, []);

  const login = async (address: string) => {
    if (typeof window === 'undefined') return;
    
    try {
      setIsLoading(true);
      setError(null);
      
      // Step 1: Get nonce from server
      const nonceResponse = await apiClient.getNonce(address);
      
      if (!nonceResponse.data) {
        throw new Error(nonceResponse.error || 'Failed to get nonce');
      }

      // Step 2: Sign message with MetaMask
      const message = nonceResponse.data.message;
      const signature = await window.ethereum.request({
        method: 'personal_sign',
        params: [message, address],
      });

      // Step 3: Verify signature with server
      const authResponse = await apiClient.verifySignature(
        address,
        signature,
        message
      );

      if (!authResponse.data) {
        throw new Error(authResponse.error || 'Authentication failed');
      }

      const { access_token, refresh_token } = authResponse.data;

      // Store tokens and wallet address
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      localStorage.setItem('walletAddress', address);

      // Update state
      setWalletAddress(address);
      apiClient.setToken(access_token);
      
      // Redirect to dashboard
      router.push('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      setError(err instanceof Error ? err.message : 'Failed to login');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    if (typeof window === 'undefined') return;
    
    // Clear local storage
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('walletAddress');
    
    // Reset state
    setWalletAddress(null);
    apiClient.clearToken();
    
    // Redirect to home
    if (isClient) {
      router.push('/');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!walletAddress,
        walletAddress,
        login,
        logout,
        isLoading,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Add this to your _app.tsx:
/*
import { AuthProvider } from '@/contexts/AuthContext';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}
*/
