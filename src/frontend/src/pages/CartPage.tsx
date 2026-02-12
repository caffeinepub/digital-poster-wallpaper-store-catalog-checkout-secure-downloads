import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useGetCart, useGetProducts, useClearCart } from '../hooks/useQueries';
import { useCreateCheckoutSession } from '../hooks/useStripeCheckout';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { toast } from 'sonner';
import ProductImage from '../components/store/ProductImage';
import type { ShoppingItem } from '../backend';

export default function CartPage() {
  const navigate = useNavigate();
  const { data: cart = [], isLoading: cartLoading } = useGetCart();
  const { data: products = [], isLoading: productsLoading } = useGetProducts();
  const clearCart = useClearCart();
  const createCheckoutSession = useCreateCheckoutSession();
  const { identity } = useInternetIdentity();

  const cartWithProducts = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const subtotal = cartWithProducts.reduce(
    (sum, item) => sum + Number(item.product.priceCents) * Number(item.quantity),
    0
  );

  const handleClearCart = async () => {
    try {
      await clearCart.mutateAsync();
      toast.success('Cart cleared');
    } catch (error) {
      toast.error('Failed to clear cart');
      console.error(error);
    }
  };

  const handleCheckout = async () => {
    if (!identity) {
      toast.error('Please login to checkout');
      return;
    }

    if (cartWithProducts.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    try {
      const items: ShoppingItem[] = cartWithProducts.map((item) => ({
        productName: item.product.title,
        productDescription: item.product.description,
        priceInCents: item.product.priceCents,
        quantity: item.quantity,
        currency: 'USD',
      }));

      const session = await createCheckoutSession.mutateAsync(items);
      if (!session?.url) {
        throw new Error('Stripe session missing url');
      }
      window.location.href = session.url;
    } catch (error) {
      toast.error('Failed to create checkout session');
      console.error(error);
    }
  };

  const isLoading = cartLoading || productsLoading;

  return (
    <div className="container py-8 md:py-12">
      <Button
        variant="ghost"
        className="mb-6 gap-2"
        onClick={() => navigate({ to: '/catalog' })}
      >
        <ArrowLeft className="h-4 w-4" />
        Continue Shopping
      </Button>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" />
                  Shopping Cart
                </CardTitle>
                {cart.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearCart}
                    disabled={clearCart.isPending}
                    className="gap-2 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                    Clear Cart
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="h-24 w-24 animate-pulse rounded bg-muted" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                        <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : cartWithProducts.length === 0 ? (
                <div className="py-12 text-center">
                  <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-semibold">Your cart is empty</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Add some amazing digital art to get started!
                  </p>
                  <Button className="mt-6" onClick={() => navigate({ to: '/catalog' })}>
                    Browse Catalog
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartWithProducts.map((item) => {
                    const price = (Number(item.product.priceCents) / 100).toFixed(2);
                    const itemTotal = (Number(item.product.priceCents) * Number(item.quantity) / 100).toFixed(2);

                    return (
                      <div key={item.productId} className="flex gap-4 rounded-lg border p-4">
                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded bg-muted">
                          <ProductImage
                            blob={item.product.previewImage}
                            alt={item.product.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <h3 className="font-semibold">{item.product.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              ${price} × {item.quantity.toString()}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold">${itemTotal}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${(subtotal / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items</span>
                  <span>{cart.reduce((sum, item) => sum + Number(item.quantity), 0)}</span>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${(subtotal / 100).toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                size="lg"
                className="w-full"
                onClick={handleCheckout}
                disabled={cartWithProducts.length === 0 || createCheckoutSession.isPending || !identity}
              >
                {createCheckoutSession.isPending ? 'Processing...' : 'Proceed to Checkout'}
              </Button>
            </CardFooter>
          </Card>

          <div className="mt-4 rounded-lg border bg-muted/30 p-4 text-sm">
            <h4 className="font-semibold mb-2">Secure Checkout</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Powered by Stripe</li>
              <li>• Instant download after payment</li>
              <li>• Secure payment processing</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
