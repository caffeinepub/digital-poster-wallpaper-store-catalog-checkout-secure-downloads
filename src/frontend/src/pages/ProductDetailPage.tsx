import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { useGetProducts, useAddToCart } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { toast } from 'sonner';
import ProductImage from '../components/store/ProductImage';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const navigate = useNavigate();
  const { data: products = [], isLoading } = useGetProducts();
  const addToCart = useAddToCart();
  const { identity } = useInternetIdentity();

  const product = products.find((p) => p.id === productId);

  const handleAddToCart = async () => {
    if (!identity) {
      toast.error('Please login to add items to cart');
      return;
    }

    if (!product) return;

    try {
      await addToCart.mutateAsync({ productId: product.id, quantity: BigInt(1) });
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-muted-foreground">The product you're looking for doesn't exist.</p>
        <Button className="mt-4" onClick={() => navigate({ to: '/catalog' })}>
          Back to Catalog
        </Button>
      </div>
    );
  }

  const price = (Number(product.priceCents) / 100).toFixed(2);

  return (
    <div className="container py-8 md:py-12">
      <Button
        variant="ghost"
        className="mb-6 gap-2"
        onClick={() => navigate({ to: '/catalog' })}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Catalog
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="aspect-square bg-muted">
              <ProductImage
                blob={product.previewImage}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            </div>
          </Card>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{product.title}</h1>
              <Badge variant="secondary">{product.productType}</Badge>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">${price}</span>
              <span className="text-sm text-muted-foreground">USD</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Description</h2>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium capitalize">{product.productType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Files Included:</span>
                  <span className="font-medium">{product.digitalFiles.length} file(s)</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {product.available ? (
              <>
                <Button
                  size="lg"
                  className="w-full gap-2"
                  onClick={handleAddToCart}
                  disabled={addToCart.isPending}
                >
                  <ShoppingCart className="h-5 w-5" />
                  {addToCart.isPending ? 'Adding...' : 'Add to Cart'}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Instant download after purchase • Lifetime access
                </p>
              </>
            ) : (
              <Button size="lg" className="w-full" disabled>
                Currently Unavailable
              </Button>
            )}
          </div>

          <div className="rounded-lg border bg-muted/30 p-4 text-sm">
            <h3 className="font-semibold mb-2">What you'll get:</h3>
            <ul className="space-y-1 text-muted-foreground">
              <li>• High-resolution digital files</li>
              <li>• Instant download after payment</li>
              <li>• Lifetime access to your purchases</li>
              <li>• Personal use license included</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
