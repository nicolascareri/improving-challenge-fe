import type { Product } from '../../types/product';
import { ProductCard } from './ProductCard';

export interface ProductGridProps {
  products: readonly Product[];
  favoriteBusyId: string | null;
  onOpenProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => Promise<void>;
}

export function ProductGrid({
  products,
  favoriteBusyId,
  onOpenProduct,
  onToggleFavorite,
}: ProductGridProps) {
  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5 p-0 sm:gap-6">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          favoriteBusyId={favoriteBusyId}
          onOpen={onOpenProduct}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  );
}
