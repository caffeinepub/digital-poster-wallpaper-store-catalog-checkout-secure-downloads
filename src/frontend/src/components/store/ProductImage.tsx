import { useState } from 'react';
import type { ExternalBlob } from '../../backend';

interface ProductImageProps {
  blob: ExternalBlob | null | undefined;
  alt: string;
  className?: string;
}

export default function ProductImage({ blob, alt, className = '' }: ProductImageProps) {
  const [imageError, setImageError] = useState(false);

  const imageUrl = blob && !imageError
    ? blob.getDirectURL()
    : '/assets/generated/product-placeholder-set.dim_6x800x800.png';

  return (
    <img
      src={imageUrl}
      alt={alt}
      className={className}
      onError={() => setImageError(true)}
    />
  );
}
