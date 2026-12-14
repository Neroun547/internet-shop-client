import { useParams, useSearchParams } from "react-router"
import InfiniteProductsGrid from "@/components/InfiniteProductsGrid"
import { useProductList } from "@/hooks/useProductList"

// /products/by-type/:id?rubricId=<rubric>: products of one product type.
// The rubricId query param is also read by the side menu (it lists that rubric's types).
export default function ProductsByTypePage() {
  const { id = "" } = useParams()
  const rubricId = useSearchParams()[0].get("rubricId") ?? undefined
  const { products, error, filters } = useProductList({ typeId: id, rubricId })

  if (error) {
    return <h2 className="mt-10 text-center text-xl">Не вдалося завантажити товари</h2>
  }
  if (!products) return null

  return <InfiniteProductsGrid initialProducts={products} filter={{ typeId: id, rubricId }} filters={filters} />
}
