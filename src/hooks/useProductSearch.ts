import { useNavigate, useSearchParams } from "react-router"

// Product search used by the NavBar (desktop) and the side menu (phones).
// The query goes to the catalog as ?search=<name>; the catalog page reads it.
export function useProductSearch() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  return {
    query: searchParams.get("search") ?? "",
    search: (name: string) => navigate(name ? `/?search=${encodeURIComponent(name)}` : "/"),
  }
}
