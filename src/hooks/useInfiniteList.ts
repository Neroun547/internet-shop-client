import { useCallback, useEffect, useRef, useState } from "react"

// Infinite scroll over a simple list (gallery, articles), like useInfiniteProducts.
// Starts from the first page the page already loaded and calls `loadMore(skip)` for the
// next page when the returned `sentinelRef` element scrolls into view. A page shorter than
// `pageSize` means the list has ended.
export function useInfiniteList<T extends { id: number }>(
  initialItems: T[],
  loadMore: (skip: number) => Promise<T[]>,
  pageSize: number,
) {
  const [items, setItems] = useState(initialItems)
  const [allLoaded, setAllLoaded] = useState(initialItems.length < pageSize)
  const [loadingMore, setLoadingMore] = useState(false)
  const busy = useRef(false)
  const sentinelRef = useRef<HTMLDivElement>(null)

  // items.length is the skip of the next request. It is a dependency so loadNext always
  // sees the current length, and so the observer below is recreated after each load:
  // a new observer checks the sentinel at once and keeps loading while it stays visible.
  const loadNext = useCallback(async () => {
    if (busy.current || allLoaded) return
    busy.current = true
    setLoadingMore(true)
    try {
      const next = await loadMore(items.length)
      setItems((prev) => [...prev, ...next.filter((item) => !prev.some((p) => p.id === item.id))])
      if (next.length < pageSize) setAllLoaded(true)
    } catch {
      // Stop on errors so the observer does not hammer the backend.
      setAllLoaded(true)
    } finally {
      busy.current = false
      setLoadingMore(false)
    }
  }, [allLoaded, items.length, loadMore, pageSize])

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

  return { items, sentinelRef, loadingMore }
}
