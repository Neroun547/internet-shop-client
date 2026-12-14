import { useEffect, useState } from "react"
import { matchPath, NavLink, useLocation, useSearchParams } from "react-router"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { DESKTOP_MEDIA_QUERY, selectSideMenuOpen, setSideMenuOpen } from "@/store/slices/uiSlice"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { useProductSearch } from "@/hooks/useProductSearch"
import { getRubricLinks, getRubricTypeLinks } from "@/api/rubrics"
import type { MenuLink } from "@/types/menu"
import { applyFilters, resetFilters, selectAppliedFilters, selectPriceRange } from "@/store/slices/filtersSlice"
import ProductFiltersForm from "./filters/ProductFiltersForm"
import SearchBar from "./SearchBar"

// Same items as the Vue client's drawer: on a rubric or type page it lists the
// rubric's types, everywhere else it lists the rubrics.
function useRubricLinks(): MenuLink[] {
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const [links, setLinks] = useState<MenuLink[]>([])

  const rubricMatch = matchPath("/products/by-rubrics/:id", pathname)
  const rubricId =
    rubricMatch?.params.id ??
    (matchPath("/products/by-type/:id", pathname) ? (searchParams.get("rubricId") ?? undefined) : undefined)

  useEffect(() => {
    let cancelled = false

    const request = rubricId ? getRubricTypeLinks(rubricId) : getRubricLinks()

    request
      .then((items) => !cancelled && setLinks(items))
      .catch(() => !cancelled && setLinks([]))

    return () => {
      cancelled = true
    }
  }, [rubricId])

  return links
}

export default function SideMenu() {
  const open = useAppSelector(selectSideMenuOpen)
  const dispatch = useAppDispatch()
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY)
  const rubricLinks = useRubricLinks()

  const topLinks: MenuLink[] = [{ title: "Головна", to: "/" }, ...rubricLinks]
  const bottomLinks: MenuLink[] = [
    { title: "Кошик", to: "/basket" },
    { title: "Статті", to: "/articles" },
    { title: "Галерея", to: "/video-photo-gallery" },
  ]

  const close = () => dispatch(setSideMenuOpen(false))
  const { query, search } = useProductSearch()
  const priceRange = useAppSelector(selectPriceRange)
  const appliedFilters = useAppSelector(selectAppliedFilters)
  const { pathname, search: locationSearch } = useLocation()

  // Filters belong to one product list: drop them when the user goes anywhere else.
  // The next list page sets its own price range once it has loaded.
  useEffect(() => {
    dispatch(resetFilters())
  }, [pathname, locationSearch, dispatch])

  // When the screen crosses the breakpoint (rotating a tablet, resizing the window,
  // switching device mode in devtools) go back to that size's default:
  // open on desktop, closed on phones.
  useEffect(() => {
    dispatch(setSideMenuOpen(isDesktop))
  }, [isDesktop, dispatch])

  const renderLinks = (items: MenuLink[]) =>
    items.map((link) => (
      <NavLink
        key={link.to}
        to={link.to}
        end
        onClick={() => !isDesktop && close()}
        className={({ isActive }) =>
          `block px-4 py-2.5 whitespace-nowrap hover:bg-gray-200 ${isActive ? "bg-gray-200 font-medium" : ""}`
        }
      >
        {link.title}
      </NavLink>
    ))

  // Same order as the Vue client: links, price/status filters (only on product lists), other links.
  const menu = (
    <nav className="py-2">
      {renderLinks(topLinks)}
      {priceRange && (
        <div className="my-2 border-y border-gray-200">
          <ProductFiltersForm
            key={JSON.stringify([priceRange, appliedFilters])}
            priceRange={priceRange}
            applied={appliedFilters}
            onApply={(filters) => {
              dispatch(applyFilters(filters))
              if (!isDesktop) close()
            }}
            onReset={() => dispatch(applyFilters(null))}
          />
        </div>
      )}
      {renderLinks(bottomLinks)}
    </nav>
  )

  // Desktop: the column smoothly grows/shrinks in width, pushing the content,
  // while the menu itself slides in from the left.
  if (isDesktop) {
    return (
      <div
        className={`sticky top-16 h-[calc(100vh-4rem)] shrink-0 overflow-hidden transition-[width] duration-300 ease-in-out ${
          open ? "w-64" : "w-0"
        }`}
      >
        <aside
          id="side-menu"
          inert={!open}
          className={`h-full w-64 overflow-y-auto border-r border-gray-200 bg-gray-50 transition-transform duration-300 ease-in-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {menu}
        </aside>
      </div>
    )
  }

  // Phones: the menu slides in over the page below the NavBar (so the burger stays
  // reachable to close it) and the backdrop fades in.
  return (
    <>
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-x-0 top-16 bottom-0 z-30 bg-black/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        id="side-menu"
        inert={!open}
        className={`fixed top-16 bottom-0 left-0 z-40 w-64 overflow-y-auto bg-gray-50 shadow-lg transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-gray-200 p-3">
          <SearchBar
            key={query}
            initialValue={query}
            onSearch={(name) => {
              close()
              search(name)
            }}
          />
        </div>
        {menu}
      </aside>
    </>
  )
}
