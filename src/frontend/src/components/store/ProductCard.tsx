import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '../../backend';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const price = (Number(product.priceCents) / 100).toFixed(2);

  return (
    <Link to="/product/$productId" params={{ productId: product.id }}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg">
        <div className="aspect-square overflow-hidden bg-muted">
          <ProductImage
            blob={product.previewImage}
            alt={product.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold leading-tight line-clamp-2">{product.title}</h3>
            <Badge variant="secondary" className="shrink-0 text-xs">
              {product.productType}
            </Badge>
          </div>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="flex w-full items-center justify-between">
            <span className="text-2xl font-bold">${price}</span>
            {!product.available && (
              <Badge variant="destructive">Unavailable</Badge>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
