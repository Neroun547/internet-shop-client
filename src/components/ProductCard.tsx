import { Link } from "react-router"
import type { Product } from "@/types/product"
import BasketButton from "./BasketButton"
import ImageSlider from "./ImageSlider"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const link = `/products/${product.id}`

  return (
    <article className="mx-auto flex w-full max-w-86 flex-col overflow-hidden rounded-lg bg-gray-50 shadow transition-shadow hover:shadow-lg pt-5">
      <ImageSlider images={product.images} alt={product.name} className="h-50 bg-white" />

      <Link to={link} className="flex flex-1 flex-col items-center gap-1 px-4 pt-3 pb-2 text-center">
        <h3 className="text-lg font-medium">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.type}</p>
        <p className={`my-1 text-sm ${product.available ? "text-green-600" : "text-red-600"}`}>
          {product.available ? "Є в наявності" : "Немає в наявності"}
        </p>
        {product.price !== null && <p className="text-lg font-semibold">{product.price} грн</p>}
        <p className="text-sm text-gray-500">
          {product.isPartner ? "Товар від партнера Zolotar" : "Товар від Zolotar"}
        </p>
      </Link>

      <div className="p-3 pt-1">
        <BasketButton product={product} />
      </div>
    </article>
  )
}
