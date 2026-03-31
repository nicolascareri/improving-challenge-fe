import { PageHeader } from './components/layout/PageHeader';
import { ProductDetail } from './components/products/ProductDetail';
import { ProductFilters } from './components/products/ProductFilters';
import { ProductGrid } from './components/products/ProductGrid';
import { EmptyState } from './components/ui/EmptyState';
import { ErrorBanner } from './components/ui/ErrorBanner';
import { LoadingState } from './components/ui/LoadingState';
import { useProductCatalog } from './context/ProductCatalogContext';

const page =
  'min-h-screen bg-gradient-to-b from-slate-100/90 via-slate-50/50 to-white';
const shellList =
  'mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10';
const shellDetail =
  'mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:py-10';

export default function App() {
  const c = useProductCatalog();

  if (c.selectedProduct) {
    return (
      <div className={page}>
        <div className={shellDetail}>
          <PageHeader
            variant="detail"
            favoritesCount={c.favoritesCount}
            onBack={c.closeProduct}
          />
          <ProductDetail
            product={c.selectedProduct}
            favoriteBusyId={c.favoriteBusyId}
            onToggleFavorite={c.toggleFavoriteForProduct}
          />
          {c.error ? <ErrorBanner message={c.error} /> : null}
        </div>
      </div>
    );
  }

  return (
    <div className={page}>
      <div className={shellList}>
        <PageHeader
          variant="list"
          title="Productos"
          favoritesCount={c.favoritesCount}
        />
        <ProductFilters
          search={c.search}
          category={c.category}
          categories={c.categories}
          sortKey={c.sortKey}
          onSearchChange={c.setSearch}
          onCategoryChange={c.setCategory}
          onSortKeyChange={c.setSortKey}
        />
        {c.loading ? (
          <LoadingState />
        ) : c.error ? (
          <ErrorBanner message={c.error} />
        ) : c.visibleProducts.length === 0 ? (
          <EmptyState message="No hay productos para mostrar." />
        ) : (
          <ProductGrid
            products={c.visibleProducts}
            favoriteBusyId={c.favoriteBusyId}
            onOpenProduct={c.openProduct}
            onToggleFavorite={c.toggleFavoriteForProduct}
          />
        )}
      </div>
    </div>
  );
}
