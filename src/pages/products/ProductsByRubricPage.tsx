import { useParams } from "react-router"
import InfiniteProductsGrid from "@/components/InfiniteProductsGrid"
import { useProductList } from "@/hooks/useProductList"

// /products/by-rubrics/:id: products of one rubric.
export default function ProductsByRubricPage() {
  const { id = "0" } = useParams()
  const { products, error, filters } = useProductList({ rubricId: id })

  if (error) {
    return <h2 className="mt-10 text-center text-xl">Не вдалося завантажити товари</h2>
  }
  if (!products) return null

  return <InfiniteProductsGrid initialProducts={products} filter={{ rubricId: id }} filters={filters} />
}
