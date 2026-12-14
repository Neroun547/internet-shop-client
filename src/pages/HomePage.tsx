import InfiniteProductsGrid from "@/components/InfiniteProductsGrid";
import { useProductList } from "@/hooks/useProductList";
import { useProductSearch } from "@/hooks/useProductSearch";

// "/" shows the catalog; "/?search=<name>" shows products found by name.
export default function HomePage() {
  const { query } = useProductSearch();
  const { products, filters } = useProductList({ name: query });

  if(products) {
    return (
      <div>
        {query && (
          <h1 className="mb-4 text-xl font-semibold">Результати пошуку: «{query}»</h1>
        )}
        <div>
          <InfiniteProductsGrid initialProducts={products} filter={{ name: query }} filters={filters} />
        </div>
      </div>
    );
  } else {
    return (
      <div></div>
    )
  }
}
