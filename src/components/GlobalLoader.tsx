import { useAppSelector } from "@/store/hooks"
import { selectIsPageLoading } from "@/store/slices/uiSlice"

// Full-screen overlay with a spinner, shown while page data is loading.
export default function GlobalLoader() {
  const loading = useAppSelector(selectIsPageLoading)

  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!loading}
      className={`fixed inset-0 z-50 flex items-start justify-center bg-black/30 pt-[25vh] transition-opacity duration-200 ${
        loading ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="h-14 w-14 animate-spin rounded-full border-8 border-brand border-t-transparent" />
      <span className="sr-only">Завантаження…</span>
    </div>
  )
}
