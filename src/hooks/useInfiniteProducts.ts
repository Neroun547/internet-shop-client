import { useCallback, useEffect, useRef, useState } from "react"
import { loadMoreProducts, PRODUCTS_PAGE_SIZE, type ProductsListFilter } from "@/api/products"
import type { ProductFilters } from "@/types/filters"
import type { Product } from "@/types/product"

// Infinite scroll over a product list. Starts from the first page the page already loaded
// (`initialProducts`) and fetches the next pages when the returned `sentinelRef` element
// scrolls into view. A new `initialProducts` (other rubric, new search…) starts over.
export function useInfiniteProducts(
  initialProducts: Product[],
  filter: ProductsListFilter,
  filters: ProductFilters | null = null,
) {
  const [products, setProducts] = useState(initialProducts)
  const [allLoaded, setAllLoaded] = useState(initialProducts.length < PRODUCTS_PAGE_SIZE)
  const [loadingMore, setLoadingMore] = useState(false)
  const [prevInitial, setPrevInitial] = useState(initialProducts)

  // Bumped on every reset so a response for the previous list is thrown away.
  const generation = useRef(0)
  const busy = useRef(false)
  const sentinelRef = useRef<HTMLDivElement>(null)

  if (initialProducts !== prevInitial) {
    setPrevInitial(initialProducts)
    setProducts(initialProducts)
    setAllLoaded(initialProducts.length < PRODUCTS_PAGE_SIZE)
    setLoadingMore(false)
  }
  useEffect(() => {
    generation.current += 1
    busy.current = false
  }, [initialProducts])

  const { rubricId, typeId, name } = filter
  const loadNext = useCallback(async () => {
    if (busy.current || allLoaded) return
    busy.current = true
    setLoadingMore(true)
    const gen = generation.current
    try {
      const next = await loadMoreProducts({ rubricId, typeId, name }, products.length, filters)
      if (gen !== generation.current) return
      setProducts((prev) => [...prev, ...next.filter((p) => !prev.some((q) => q.id === p.id))])
      if (next.length < PRODUCTS_PAGE_SIZE) setAllLoaded(true)
    } catch {
      // Stop on errors so the observer does not hammer the backend.
      if (gen === generation.current) setAllLoaded(true)
    } finally {
      if (gen === generation.current) {
        busy.current = false
        setLoadingMore(false)
      }
    }
  }, [allLoaded, products.length, rubricId, typeId, name, filters])

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || allLoaded) return
    // Start loading a bit before the user reaches the end of the list.
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) loadNext()
    }, { rootMargin: "400px" })
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [loadNext, allLoaded])

  return { products, sentinelRef, loadingMore, allLoaded }
}
