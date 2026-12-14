import { useState, type FormEvent } from "react"

interface SearchBarProps {
  initialValue?: string
  onSearch: (name: string) => void
}

export default function SearchBar({ initialValue = "", onSearch }: SearchBarProps) {
  const [name, setName] = useState(initialValue)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    onSearch(name.trim())
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="flex w-full max-w-xl gap-2">
      <input
        type="search"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Пошук товару:"
        aria-label="Пошук товару"
        className="min-w-0 flex-1 rounded bg-white px-3 py-1.5 text-black outline-none focus:ring-2 focus:ring-black/40"
      />
      <button
        type="submit"
        aria-label="Знайти"
        className="flex items-center justify-center rounded bg-black px-3 text-white hover:bg-black/80"
      >
        {/* Material Design "magnify" icon (mdi-magnify) */}
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" />
        </svg>
      </button>
    </form>
  )
}
