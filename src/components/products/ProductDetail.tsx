import type { Product } from '../../types/product';
import { isFavoriteProduct } from '../../types/product';

export interface ProductDetailProps {
  product: Product;
  favoriteBusyId: string | null;
  onToggleFavorite: (productId: string) => Promise<void>;
}

export function ProductDetail({
  product,
  favoriteBusyId,
  onToggleFavorite,
}: ProductDetailProps) {
  const fav = isFavoriteProduct(product);
  const busy = favoriteBusyId === product.id;

  return (
    <main className="rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="mb-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        {product.name}
      </h1>
      <p className="mb-5 flex flex-wrap items-center gap-3">
        <span className="rounded-lg bg-neutral-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-600 ring-1 ring-neutral-200/80">
          {product.category}
        </span>
        <span className="text-2xl font-bold tabular-nums text-blue-600">
          ${product.price.toFixed(2)}
        </span>
      </p>
      <p className="mb-8 leading-relaxed text-neutral-600">{product.description}</p>
      <button
        type="button"
        className={
          fav
            ? 'btn-secondary gap-2'
            : 'btn-primary gap-2 shadow-blue-600/20 hover:shadow-md'
        }
        disabled={busy}
        onClick={() => void onToggleFavorite(product.id)}
      >
        <span aria-hidden>{fav ? '♥' : '♡'}</span>
        {busy
          ? 'Actualizando…'
          : fav
            ? 'Quitar de favoritos'
            : 'Agregar a favoritos'}
      </button>
    </main>
  );
}
