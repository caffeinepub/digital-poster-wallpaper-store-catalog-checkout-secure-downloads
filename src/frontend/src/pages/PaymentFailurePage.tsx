import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { XCircle, ShoppingCart } from 'lucide-react';

export default function PaymentFailurePage() {
  const navigate = useNavigate();

  return (
    <div className="container flex min-h-[60vh] items-center justify-center py-16">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <XCircle className="mx-auto h-12 w-12 text-destructive" />
          <CardTitle className="mt-4">Payment Cancelled</CardTitle>
          <CardDescription>Your checkout was cancelled or failed</CardDescription>
        </CardHeader>
        <CardContent className="text-center text-sm text-muted-foreground">
          <p>
            No charges were made to your account. Your cart items are still saved if you'd like to try again.
          </p>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <Button
            className="w-full gap-2"
            onClick={() => navigate({ to: '/cart' })}
          >
            <ShoppingCart className="h-4 w-4" />
            Return to Cart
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
