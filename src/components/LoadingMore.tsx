// Spinner under an infinite list while the next page loads.
export default function LoadingMore() {
  return (
    <div role="status" className="flex justify-center py-6">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
      <span className="sr-only">Завантаження…</span>
    </div>
  )
}
