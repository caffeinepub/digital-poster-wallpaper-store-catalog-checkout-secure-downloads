import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useGetProducts, useAddProduct, useUpdateProduct } from '../../hooks/useQueries';
import { ProductType, type Product } from '../../backend';
import { toast } from 'sonner';
import { Plus, Edit } from 'lucide-react';
import { ExternalBlob } from '../../backend';
import DigitalAssetUploader from './DigitalAssetUploader';

export default function ProductEditor() {
  const { data: products = [] } = useGetProducts();
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    productType: ProductType.poster,
    category: '',
    priceCents: '',
    available: true,
  });
  const [previewImage, setPreviewImage] = useState<ExternalBlob | null>(null);
  const [digitalFiles, setDigitalFiles] = useState<ExternalBlob[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.priceCents) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!previewImage) {
      toast.error('Please upload a preview image');
      return;
    }

    if (digitalFiles.length === 0) {
      toast.error('Please upload at least one digital file');
      return;
    }

    const product: Product = {
      id: editingProduct?.id || `product-${Date.now()}`,
      title: formData.title,
      description: formData.description,
      productType: formData.productType,
      category: formData.category,
      priceCents: BigInt(Math.round(parseFloat(formData.priceCents) * 100)),
      available: formData.available,
      createdAt: editingProduct?.createdAt || BigInt(Date.now() * 1000000),
      previewImage: previewImage,
      digitalFiles: digitalFiles,
    };

    try {
      if (editingProduct) {
        await updateProduct.mutateAsync(product);
        toast.success('Product updated successfully');
      } else {
        await addProduct.mutateAsync(product);
        toast.success('Product added successfully');
      }
      resetForm();
    } catch (error) {
      toast.error('Failed to save product');
      console.error(error);
    }
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData({
      title: '',
      description: '',
      productType: ProductType.poster,
      category: '',
      priceCents: '',
      available: true,
    });
    setPreviewImage(null);
    setDigitalFiles([]);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      description: product.description,
      productType: product.productType,
      category: product.category,
      priceCents: (Number(product.priceCents) / 100).toString(),
      available: product.available,
    });
    setPreviewImage(product.previewImage);
    setDigitalFiles(product.digitalFiles);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</CardTitle>
          <CardDescription>
            {editingProduct ? 'Update product details' : 'Create a new digital product'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Product title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Product description"
                rows={4}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="type">Type *</Label>
                <Select
                  value={formData.productType}
                  onValueChange={(value) => setFormData({ ...formData, productType: value as ProductType })}
                >
                  <SelectTrigger id="type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ProductType.poster}>Poster</SelectItem>
                    <SelectItem value={ProductType.wallpaper}>Wallpaper</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Abstract, Nature"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price (USD) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.priceCents}
                onChange={(e) => setFormData({ ...formData, priceCents: e.target.value })}
                placeholder="9.99"
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="available">Available for Purchase</Label>
                <p className="text-sm text-muted-foreground">
                  Make this product visible in the catalog
                </p>
              </div>
              <Switch
                id="available"
                checked={formData.available}
                onCheckedChange={(checked) => setFormData({ ...formData, available: checked })}
              />
            </div>

            <DigitalAssetUploader
              previewImage={previewImage}
              digitalFiles={digitalFiles}
              onPreviewImageChange={setPreviewImage}
              onDigitalFilesChange={setDigitalFiles}
            />

            <div className="flex gap-2">
              <Button type="submit" disabled={addProduct.isPending || updateProduct.isPending}>
                {editingProduct ? 'Update Product' : 'Add Product'}
              </Button>
              {editingProduct && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Products List */}
      <Card>
        <CardHeader>
          <CardTitle>Existing Products</CardTitle>
          <CardDescription>Manage your product catalog</CardDescription>
        </CardHeader>
        <CardContent>
          {products.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              No products yet. Create your first product!
            </div>
          ) : (
            <div className="space-y-3">
              {products.map((product) => (
                <div key={product.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="space-y-1">
                    <p className="font-medium">{product.title}</p>
                    <p className="text-sm text-muted-foreground">
                      ${(Number(product.priceCents) / 100).toFixed(2)} • {product.productType}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => handleEdit(product)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
