import { useParams } from "react-router"
import { getProduct } from "@/api/products"
import BasketButton from "@/components/BasketButton"
import ImageSlider from "@/components/ImageSlider"
import { usePageData } from "@/hooks/usePageData"

// /products/:id: one product with all its photos.
export default function ProductPage() {
  const { id = "" } = useParams()
  const { data: product, error } = usePageData(() => getProduct(id), [id])

  if (error) {
    return <h2 className="mt-10 text-center text-xl">Не вдалося завантажити товар</h2>
  }
  if (product === null) {
    return <h2 className="mt-10 text-center text-xl">Товар не знайдено</h2>
  }
  if (!product) return null

  return (
    <article className="mx-auto max-w-5xl overflow-hidden rounded-lg bg-gray-50 shadow md:grid md:grid-cols-2">
      <ImageSlider images={product.images} alt={product.name} className="h-80 bg-white md:h-[28rem]" />

      <div className="flex flex-col gap-2 p-6">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.type}</p>
        {product.price !== null && <p className="text-2xl font-semibold">{product.price} грн</p>}
        <p className={product.available ? "text-green-600" : "text-red-600"}>
          {product.available ? "Є в наявності" : "Немає в наявності"}
        </p>
        <p className="text-sm text-gray-500">
          {product.isPartner ? "Товар від партнера Zolotar" : "Товар від Zolotar"}
        </p>
        <p className="mt-2 whitespace-pre-line">{product.description}</p>
        <BasketButton product={product} className="mt-auto" />
      </div>
    </article>
  )
}
