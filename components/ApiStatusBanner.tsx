'use client';

import { useEffect, useState } from 'react';
import { apiHealthChecker } from '@/lib/api-health';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ApiStatusBanner() {
  const [status, setStatus] = useState(apiHealthChecker.getStatus());
  const [isChecking, setIsChecking] = useState(false);

  // Check API health on component mount and when status changes
  useEffect(() => {
    const checkHealth = async () => {
      setIsChecking(true);
      try {
        await apiHealthChecker.checkHealth();
      } finally {
        setIsChecking(false);
      }
    };

    // Initial check
    checkHealth();

    // Set up interval for periodic checks (every 30 seconds)
    const intervalId = setInterval(checkHealth, 30000);

    // Set up listener for status changes
    const listener = (newStatus: any) => setStatus(newStatus);
    apiHealthChecker.addListener(listener);

    // Cleanup
    return () => {
      clearInterval(intervalId);
      apiHealthChecker.removeListener(listener);
    };
  }, []);

  // Don't show anything if we're connected
  if (status.isConnected) {
    return null;
  }

  return (
    <div className="w-full px-4 py-2">
      <Alert variant="destructive">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div className="ml-3 flex-1">
            <AlertTitle className="font-medium">
              Cannot connect to the server
            </AlertTitle>
            <AlertDescription className="mt-1">
              {status.message || 'The backend server is not responding.'}
              <div className="mt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    setIsChecking(true);
                    try {
                      await apiHealthChecker.checkHealth();
                    } finally {
                      setIsChecking(false);
                    }
                  }}
                  disabled={isChecking}
                >
                  {isChecking ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    'Retry Connection'
                  )}
                </Button>
              </div>
            </AlertDescription>
          </div>
        </div>
      </Alert>
    </div>
  );
}
