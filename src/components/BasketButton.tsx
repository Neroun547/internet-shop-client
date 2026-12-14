import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { addProduct, selectIsInBasket } from "@/store/slices/basketSlice"
import type { Product } from "@/types/product"

interface BasketButtonProps {
  product: Product
  className?: string
}

// "Додати в кошик" button; turns into a disabled "Вже в кошику" once the product is in the basket.
export default function BasketButton({ product, className = "" }: BasketButtonProps) {
  const dispatch = useAppDispatch()
  const inBasket = useAppSelector(selectIsInBasket(product.id))

  if (inBasket) {
    return (
      <button type="button" disabled className={`w-full rounded bg-gray-200 py-2 text-black ${className}`}>
        Вже в кошику
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => dispatch(addProduct(product))}
      className={`w-full rounded bg-green-600 py-2 font-medium text-white hover:bg-green-700 ${className}`}
    >
      Додати в кошик
    </button>
  )
}
