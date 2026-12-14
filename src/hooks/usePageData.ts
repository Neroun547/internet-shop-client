import { useEffect, useState, type DependencyList } from "react"
import { useAppDispatch } from "@/store/hooks"
import { pageLoadFinished, pageLoadStarted } from "@/store/slices/uiSlice"

interface PageData<T> {
  data: T | undefined
  error: unknown
}

// Loads data for a page and shows the global loader while the request is in flight.
// `load` is a function from src/api (e.g. getProducts). Reloads when `deps` change;
// a response that arrives after the page was left or deps changed is ignored.
export function usePageData<T>(load: () => Promise<T>, deps: DependencyList = []): PageData<T> {
  const dispatch = useAppDispatch()
  const [data, setData] = useState<T>()
  const [error, setError] = useState<unknown>(null)

  useEffect(() => {
    let cancelled = false
    dispatch(pageLoadStarted())

    load()
      .then((result) => {
        if (!cancelled) {
          setData(result)
          setError(null)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err)
      })
      .finally(() => dispatch(pageLoadFinished()))

    return () => {
      cancelled = true
    }
    // deps are passed in by the caller, like in useEffect itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, error }
}
