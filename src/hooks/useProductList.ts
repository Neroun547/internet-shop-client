import { useEffect } from "react"
import { getProductList, type ProductsListFilter } from "@/api/products"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { selectAppliedFilters, setPriceRange } from "@/store/slices/filtersSlice"
import { usePageData } from "./usePageData"

// First page of a product list page (catalog, search, rubric, type), with the side menu
// filters applied. Reloads when the list or the applied filters change, and gives the
// list's price range to the filter form.
export function useProductList(list: ProductsListFilter) {
  const dispatch = useAppDispatch()
  const filters = useAppSelector(selectAppliedFilters)
  const { rubricId, typeId, name } = list

  const { data, error } = usePageData(
    () => getProductList({ rubricId, typeId, name }, filters),
    [rubricId, typeId, name, filters],
  )

  useEffect(() => {
    if (data?.priceRange) dispatch(setPriceRange(data.priceRange))
  }, [data, dispatch])

  return { products: data?.products, error, filters }
}
