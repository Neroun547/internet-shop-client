import type { ProductsListFilter } from "@/api/products"
import { useInfiniteProducts } from "@/hooks/useInfiniteProducts"
import type { ProductFilters } from "@/types/filters"
import type { Product } from "@/types/product"
import ProductsGrid from "./ProductsGrid"

interface InfiniteProductsGridProps {
  // First page, loaded by the page itself (with the global loader).
  initialProducts: Product[]
  // Which list to continue when scrolling down.
  filter?: ProductsListFilter
  // Price/availability filters of the first page, so next pages match it.
  filters?: ProductFilters | null
}

// Product grid that loads the next products when the user scrolls to its end.
export default function InfiniteProductsGrid({ initialProducts, filter = {}, filters = null }: InfiniteProductsGridProps) {
  const { products, sentinelRef, loadingMore } = useInfiniteProducts(initialProducts, filter, filters)

  return (
    <>
      <ProductsGrid products={products} />
      <div ref={sentinelRef} aria-hidden="true" />
      {loadingMore && (
        <div role="status" className="flex justify-center py-6">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
          <span className="sr-only">Завантаження…</span>
        </div>
      )}
    </>
  )
}
