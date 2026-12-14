import { useState, type FormEvent } from "react"
import type { OrderForm as OrderFormValues } from "@/api/orders"

interface OrderFormProps {
  submitting: boolean
  onSubmit: (values: OrderFormValues) => void
}

const EMPTY: OrderFormValues = { firstName: "", lastName: "", contactInfo: "", remark: "" }
const REQUIRED: (keyof OrderFormValues)[] = ["firstName", "lastName", "contactInfo"]

const FIELDS: { name: keyof OrderFormValues; placeholder: string }[] = [
  { name: "firstName", placeholder: "Ваше ім'я" },
  { name: "lastName", placeholder: "Ваше прізвище" },
  { name: "contactInfo", placeholder: "Телеграм, WhatsApp, Viber, мобільний номер і т.д" },
  { name: "remark", placeholder: "Примітка" },
]

export default function OrderForm({ submitting, onSubmit }: OrderFormProps) {
  const [values, setValues] = useState<OrderFormValues>(EMPTY)
  // Errors are shown only after the first submit attempt.
  const [triedSubmit, setTriedSubmit] = useState(false)

  const isMissing = (name: keyof OrderFormValues) => REQUIRED.includes(name) && !values[name].trim()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setTriedSubmit(true)
    if (REQUIRED.some(isMissing)) return
    onSubmit(values)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto flex max-w-xl flex-col gap-3">
      <h2 className="text-center text-xl font-semibold">Вкажіть як з вами зв'язатися</h2>
      {FIELDS.map(({ name, placeholder }) => {
        const error = triedSubmit && isMissing(name)
        return (
          <label key={name} className="flex flex-col gap-1">
            <input
              name={name}
              value={values[name]}
              onChange={(e) => setValues({ ...values, [name]: e.target.value })}
              placeholder={placeholder}
              aria-invalid={error}
              className={`rounded border px-3 py-2.5 outline-none focus:ring-2 ${
                error ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-brand"
              }`}
            />
            {error && <span className="text-sm text-red-600">Це поле обов'язкове</span>}
          </label>
        )
      })}
      <button
        type="submit"
        disabled={submitting}
        className="mt-2 rounded bg-green-600 py-3 font-medium text-white hover:bg-green-700 disabled:opacity-60"
      >
        {submitting ? "Відправляємо…" : "Замовити зараз"}
      </button>
    </form>
  )
}
