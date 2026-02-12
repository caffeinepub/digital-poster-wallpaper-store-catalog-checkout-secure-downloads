import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Download, Loader2 } from 'lucide-react';
import { useGetStripeSessionStatus } from '../hooks/useStripeCheckout';

export default function PaymentSuccessPage() {
  const navigate = useNavigate();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const getSessionStatus = useGetStripeSessionStatus();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('session_id');
    if (id) {
      setSessionId(id);
      getSessionStatus.mutate(id);
    }
  }, []);

  const isVerified = getSessionStatus.isSuccess && 
    getSessionStatus.data?.__kind__ === 'completed';

  return (
    <div className="container flex min-h-[60vh] items-center justify-center py-16">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          {getSessionStatus.isPending ? (
            <>
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
              <CardTitle className="mt-4">Verifying Payment...</CardTitle>
              <CardDescription>Please wait while we confirm your purchase</CardDescription>
            </>
          ) : isVerified ? (
            <>
              <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
              <CardTitle className="mt-4">Payment Successful!</CardTitle>
              <CardDescription>Your order has been confirmed</CardDescription>
            </>
          ) : (
            <>
              <CardTitle>Payment Processing</CardTitle>
              <CardDescription>Your payment is being processed</CardDescription>
            </>
          )}
        </CardHeader>
        <CardContent className="text-center text-sm text-muted-foreground">
          {isVerified ? (
            <p>
              Thank you for your purchase! Your digital files are now available for download in your account.
            </p>
          ) : (
            <p>
              This may take a few moments. You can check your account for downloads once verification is complete.
            </p>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <Button
            className="w-full gap-2"
            onClick={() => navigate({ to: '/account' })}
            disabled={!isVerified}
          >
            <Download className="h-4 w-4" />
            View Downloads
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate({ to: '/catalog' })}
          >
            Continue Shopping
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
