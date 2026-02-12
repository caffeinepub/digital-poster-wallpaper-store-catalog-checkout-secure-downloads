import { useState, useMemo } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import ProductCard from '../components/store/ProductCard';
import { useGetProducts } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductType } from '../backend';

export default function CatalogPage() {
  const { data: products = [], isLoading } = useGetProducts();
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((p) => p.available);

    // Apply type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter((p) => p.productType === typeFilter);
    }

    // Apply sorting
    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => Number(a.priceCents) - Number(b.priceCents));
        break;
      case 'price-high':
        sorted.sort((a, b) => Number(b.priceCents) - Number(a.priceCents));
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
        break;
      case 'oldest':
        sorted.sort((a, b) => Number(a.createdAt) - Number(b.createdAt));
        break;
    }

    return sorted;
  }, [products, typeFilter, sortBy]);

  return (
    <div className="container py-8 md:py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Art Catalog</h1>
          <p className="text-muted-foreground">
            Browse our complete collection of digital posters and wallpapers
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="w-full space-y-2 sm:w-auto sm:min-w-[200px]">
            <Label htmlFor="type-filter">Type</Label>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger id="type-filter">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value={ProductType.poster}>Posters</SelectItem>
                <SelectItem value={ProductType.wallpaper}>Wallpapers</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-full space-y-2 sm:w-auto sm:min-w-[200px]">
            <Label htmlFor="sort-by">Sort By</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger id="sort-by">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-sm text-muted-foreground">
          {isLoading ? (
            'Loading products...'
          ) : (
            `Showing ${filteredAndSortedProducts.length} ${filteredAndSortedProducts.length === 1 ? 'product' : 'products'}`
          )}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-square w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredAndSortedProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed p-12 text-center">
            <p className="text-muted-foreground">
              No products found matching your filters. Try adjusting your selection.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
