import { useState } from "react"
import { createOrder, type OrderForm as OrderFormValues } from "@/api/orders"
import BasketItemRow from "@/components/basket/BasketItemRow"
import OrderForm from "@/components/basket/OrderForm"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { clearBasket, selectBasketItems, selectBasketTotal } from "@/store/slices/basketSlice"

export default function BasketPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectBasketItems)
  const total = useAppSelector(selectBasketTotal)
  const [submitting, setSubmitting] = useState(false)
  const [orderError, setOrderError] = useState(false)
  const [ordered, setOrdered] = useState(false)

  async function handleOrder(form: OrderFormValues) {
    setSubmitting(true)
    setOrderError(false)
    try {
      await createOrder(items, form)
      dispatch(clearBasket())
      setOrdered(true)
    } catch {
      setOrderError(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (ordered) {
    return (
      <div className="mx-auto mt-10 max-w-md rounded-lg text-white bg-green-500 p-6 text-center shadow">
        <svg viewBox="0 0 24 24" className="mx-auto mb-3 h-16 w-16" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z" />
        </svg>
        <p className="text-lg font-bold">Замовлення зроблено успішно. З вами зв'яжеться менеджер.</p>
      </div>
    )
  }

  if (items.length === 0) {
    return <h2 className="mt-10 text-center text-xl">Кошик порожній</h2>
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-2 text-2xl font-bold">Кошик</h1>
      <ul className="divide-y divide-gray-200">
        {items.map((item) => (
          <BasketItemRow key={item.id} item={item} />
        ))}
      </ul>
      <p className="mt-4 border-t border-gray-200 pt-4 text-right text-xl font-bold">Загальна сума: {total} грн</p>

      <div className="mt-10">
        <OrderForm submitting={submitting} onSubmit={handleOrder} />
        {orderError && (
          <p className="mt-3 text-center text-red-600">Не вдалося оформити замовлення. Спробуйте ще раз.</p>
        )}
      </div>
    </div>
  )
}
