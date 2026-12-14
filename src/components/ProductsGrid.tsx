import type { Product } from "@/types/product"
import ProductCard from "./ProductCard"

interface ProductsGridProps {
  products: Product[]
}

// Responsive grid of product cards: 1 column on phones, 2 on tablets, 4 on wide screens.
export default function ProductsGrid({ products }: ProductsGridProps) {
  if (products.length === 0) {
    return <h2 className="mt-10 text-center text-xl">За вашим запитом товарів не знайдено :(</h2>
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
