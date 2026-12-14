import { useState } from "react"
import { Link } from "react-router"
import { useAppDispatch } from "@/store/hooks"
import { removeProduct, setProductCount } from "@/store/slices/basketSlice"
import type { BasketItem } from "@/types/basket"

interface BasketItemRowProps {
  item: BasketItem
}

export default function BasketItemRow({ item }: BasketItemRowProps) {
  const dispatch = useAppDispatch()
  const setCount = (count: number) => dispatch(setProductCount({ id: item.id, count }))
  const link = `/products/${item.id}`
  // Text typed into the count field; null while it matches the stored count.
  // Lets the customer clear the field and type a new number.
  const [draft, setDraft] = useState<string | null>(null)

  function handleCountInput(value: string) {
    setDraft(value)
    const count = Number(value)
    if (Number.isInteger(count) && count >= 1) setCount(count)
  }

  return (
    <li className="flex flex-wrap items-center gap-4 py-4 sm:flex-nowrap">
      <Link to={link} className="h-20 w-20 shrink-0 overflow-hidden rounded bg-white">
        {item.images[0] ? (
          <img src={item.images[0]} alt={item.name} className="h-full w-full object-contain" />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-gray-400">Немає фото</div>
        )}
      </Link>

      <div className="min-w-0 flex-1">
        <Link to={link} className="font-medium hover:underline">
          {item.name}
        </Link>
        <p className="text-sm text-gray-500">{item.price ?? 0} грн / шт.</p>
      </div>

      <div className="flex items-center rounded border border-gray-300">
        <button
          type="button"
          onClick={() => { setDraft(null); setCount(item.count - 1) }}
          disabled={item.count <= 1}
          aria-label="Зменшити кількість"
          className="h-9 w-9 text-lg hover:bg-gray-100 disabled:text-gray-300"
        >
          −
        </button>
        <input
          type="number"
          min={1}
          value={draft ?? item.count}
          onChange={(e) => handleCountInput(e.target.value)}
          onBlur={() => setDraft(null)}
          aria-label="Кількість"
          className="h-9 w-14 border-x border-gray-300 text-center outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button
          type="button"
          onClick={() => { setDraft(null); setCount(item.count + 1) }}
          aria-label="Збільшити кількість"
          className="h-9 w-9 text-lg hover:bg-gray-100"
        >
          +
        </button>
      </div>

      <p className="w-28 text-right font-semibold">{(item.price ?? 0) * item.count} грн</p>

      <button
        type="button"
        onClick={() => dispatch(removeProduct(item.id))}
        aria-label={`Видалити «${item.name}» з кошика`}
        className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-red-600"
      >
        {/* Material Design "delete" icon (mdi-delete) */}
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
        </svg>
      </button>
    </li>
  )
}
