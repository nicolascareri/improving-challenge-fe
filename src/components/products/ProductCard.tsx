import type { Product } from '../../types/product';
import { isFavoriteProduct } from '../../types/product';

export interface ProductCardProps {
  product: Product;
  favoriteBusyId: string | null;
  onOpen: (product: Product) => void;
  onToggleFavorite: (productId: string) => Promise<void>;
}

export function ProductCard({
  product,
  favoriteBusyId,
  onOpen,
  onToggleFavorite,
}: ProductCardProps) {
  const fav = isFavoriteProduct(product);
  const busy = favoriteBusyId === product.id;

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-md">
      <button
        type="button"
        className="flex w-full flex-1 cursor-pointer flex-col items-start gap-1.5 border-0 bg-transparent p-4 text-left text-neutral-900 transition-colors hover:bg-slate-50/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        onClick={() => onOpen(product)}
      >
        <span className="line-clamp-2 text-base font-semibold leading-snug text-neutral-900">
          {product.name}
        </span>
        <span className="text-lg font-bold tabular-nums text-blue-600">
          ${product.price.toFixed(2)}
        </span>
        <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-neutral-600">
          {product.category}
        </span>
      </button>
      <div className="border-t border-neutral-100 bg-slate-50/40 px-4 pb-4 pt-3">
        <button
          type="button"
          className={
            fav
              ? 'inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-900 shadow-sm transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60 sm:w-auto'
              : 'inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm font-semibold text-neutral-700 shadow-sm transition hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60 sm:w-auto'
          }
          disabled={busy}
          aria-pressed={fav}
          onClick={(e) => {
            e.stopPropagation();
            void onToggleFavorite(product.id);
          }}
        >
          <span aria-hidden className="text-base leading-none">
            {fav ? '♥' : '♡'}
          </span>
          {busy ? '…' : fav ? 'Quitar' : 'Favorito'}
        </button>
      </div>
    </li>
  );
}
