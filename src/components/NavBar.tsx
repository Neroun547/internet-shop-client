import { Link } from "react-router"
import { useProductSearch } from "@/hooks/useProductSearch"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { selectBasketCount } from "@/store/slices/basketSlice"
import { selectSideMenuOpen, toggleSideMenu } from "@/store/slices/uiSlice"
import SearchBar from "./SearchBar"

export default function NavBar() {
  const count = useAppSelector(selectBasketCount)
  const sideMenuOpen = useAppSelector(selectSideMenuOpen)
  const dispatch = useAppDispatch()
  const { query, search } = useProductSearch()

  return (
    <header className="sticky top-0 z-20 bg-brand text-black" style={{ boxShadow: "0px 2px 4px -1px var(--v-shadow-key-umbra-opacity, rgba(0, 0, 0, 0.2)), 0px 4px 5px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.14)), 0px 1px 10px 0px var(--v-shadow-key-ambient-opacity, rgba(0, 0, 0, 0.12))" }}>
      <nav className="flex h-16 items-center justify-between gap-4 px-4">
        <button
          type="button"
          onClick={() => dispatch(toggleSideMenu())}
          aria-label={sideMenuOpen ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={sideMenuOpen}
          aria-controls="side-menu"
          className="-ml-2 shrink-0 rounded-full p-2 hover:bg-black/10"
        >
          {/* Material Design "menu" icon (mdi-menu) */}
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z" />
          </svg>
        </button>
        <Link to="/" className="mr-auto shrink-0 text-xl font-semibold md:mr-0">
          zolotar.shop
        </Link>
        {/* On phones the search lives in the side menu: there is no room for it here. */}
        <div className="hidden flex-1 justify-center md:flex">
          <SearchBar key={query} initialValue={query} onSearch={search} />
        </div>
        
        <Link
          to="/basket"
          aria-label={`Кошик, товарів: ${count}`}
          className="relative shrink-0 rounded-full p-2 hover:bg-black/10"
        >
          {/* Material Design "cart" icon (mdi-cart) */}
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z" />
          </svg>
          {count > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-xs font-semibold text-brand">
              {count}
            </span>
          )}
        </Link>
      </nav>
    </header>
  )
}
