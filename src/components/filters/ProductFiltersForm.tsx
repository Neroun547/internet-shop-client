import { useState, type FormEvent } from "react"
import type { PriceRange } from "@/api/products"
import type { AvailabilityStatus, ProductFilters } from "@/types/filters"

interface ProductFiltersFormProps {
  priceRange: PriceRange
  applied: ProductFilters | null
  onApply: (filters: ProductFilters) => void
  onReset: () => void
}

const STATUS_OPTIONS: { value: AvailabilityStatus; label: string }[] = [
  { value: "all", label: "Всі" },
  { value: "available", label: "Є в наявності" },
  { value: "not_available", label: "Немає в наявності" },
]

// A range input only accepts min + k * step, so with a bigger step the real max price is
// unreachable whenever (max - min) is not a multiple of it (e.g. 1..100 with step 10 stops at 91).
const PRICE_STEP = 1
// Half of the slider thumb width (18px, see .price-range in index.css): the thumb centre moves
// between THUMB_RADIUS and width - THUMB_RADIUS, so the drawn track is inset by it to match.
const THUMB_RADIUS = 9

// Price and availability filters. Nothing is applied until "Застосувати" is pressed.
export default function ProductFiltersForm({ priceRange, applied, onApply, onReset }: ProductFiltersFormProps) {
  const min = Math.floor(priceRange.min ?? 0)
  const max = Math.ceil(priceRange.max ?? 0)

  const [status, setStatus] = useState<AvailabilityStatus>(applied?.status ?? "all")
  const [from, setFrom] = useState(String(applied?.priceFrom ?? min))
  const [to, setTo] = useState(String(applied?.priceTo ?? max))

  const fromNum = Number(from) || 0
  const toNum = Number(to) || 0

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    onApply({ status, priceFrom: Math.min(fromNum, toNum), priceTo: Math.max(fromNum, toNum) })
  }

  const inputClass = "w-full min-w-0 rounded border border-gray-400 bg-white px-2 py-1.5 outline-none focus:ring-2 focus:ring-brand"
  const percent = (v: number) => (max > min ? ((v - min) / (max - min)) * 100 : 0)

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 px-4 py-3">
      <h3 className="font-semibold">Ціна:</h3>
      <div className="flex gap-3">
        <input
          type="number"
          inputMode="numeric"
          placeholder="Від:"
          aria-label="Ціна від"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className={inputClass}
        />
        <input
          type="number"
          inputMode="numeric"
          placeholder="До:"
          aria-label="Ціна до"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className={inputClass}
        />
      </div>

      {max > min && (
        <div className="relative h-6">
          <div className="absolute inset-y-0" style={{ left: THUMB_RADIUS, right: THUMB_RADIUS }}>
            <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded bg-gray-300" />
            <div
              className="absolute top-1/2 h-1 -translate-y-1/2 rounded bg-brand"
              style={{
                left: `${percent(Math.min(fromNum, toNum))}%`,
                right: `${100 - percent(Math.max(fromNum, toNum))}%`,
              }}
            />
          </div>
          <input
            type="range"
            min={min}
            max={max}
            step={PRICE_STEP}
            value={Math.min(Math.max(fromNum, min), max)}
            onChange={(e) => setFrom(String(Math.min(Number(e.target.value), toNum)))}
            aria-label="Ціна від"
            // Both thumbs at the right end: the "from" one must be on top, or neither can move.
            className={`price-range absolute inset-0 w-full ${fromNum > (min + max) / 2 ? "z-10" : ""}`}
          />
          <input
            type="range"
            min={min}
            max={max}
            step={PRICE_STEP}
            value={Math.min(Math.max(toNum, min), max)}
            onChange={(e) => setTo(String(Math.max(Number(e.target.value), fromNum)))}
            aria-label="Ціна до"
            className="price-range absolute inset-0 w-full"
          />
        </div>
      )}

      <label className="flex flex-col gap-2">
        <span className="font-semibold">Статус:</span>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as AvailabilityStatus)}
          className="rounded border border-gray-400 bg-white px-2 py-2 outline-none focus:ring-2 focus:ring-brand"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className="rounded bg-green-600 py-2 font-medium text-white hover:bg-green-700">
        Застосувати
      </button>
      {applied && (
        <button type="button" onClick={onReset} className="rounded py-1.5 text-sm text-gray-600 hover:bg-gray-200">
          Скинути фільтри
        </button>
      )}
    </form>
  )
}
