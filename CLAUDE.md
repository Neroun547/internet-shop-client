# CLAUDE.md

Storefront of the zolotar jewelry online shop, React rewrite of `internet-shop-client` (Vue + Vuetify). The backend lives in `internet-shop` (NestJS); the storefront uses its public `/api/...` endpoints.

Stack: React 19, TypeScript, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), Redux Toolkit + react-redux, react-router, axios.

## Important rules

- **Do not read or edit `.env` files.**
- Communicate with the user in Russian.
- Do not change the Vue client (`internet-shop-client`) while porting.

## Conventions

- **Backend calls live only in `src/api/`**, one file per entity (`rubrics.ts`, `products.ts`, `articles.ts`, ...). Each file exports functions that call the backend and **map the response** into the shape the UI needs (backend DTO types stay private to the file). Components and slices never call axios directly and never map raw responses; they just call these functions.
- Storage logic lives in `src/storage/`; app state lives in Redux.

## Commands

```bash
npm run dev      # Vite dev server on port 3457 (the Vue client uses 3456)
npm run build    # type-check (tsc -b) + production build
npm run preview  # preview the build
npm run lint     # oxlint (double quotes enforced via @stylistic)
npm run lint:fix # oxlint --fix
```

## Structure

- `src/main.tsx`: entry; wraps the app in the Redux `Provider` and `RouterProvider`.
- `src/router.tsx`: route table. Routes mirror the Vue client's file-based routes (`/`, `/basket`, `/products/:id`, `/products/by-type/:id`, `/products/by-rubrics/:id`, `/articles`, `/articles/:id`, `/video-photo-gallery`, `/video-photo-gallery/:id`); implemented so far: `/`, `/basket`, `/products/by-rubrics/:id` (`pages/products/ProductsByRubricPage.tsx`), `/products/by-type/:id?rubricId=` (`pages/products/ProductsByTypePage.tsx`), `/products/:id` (`pages/products/ProductPage.tsx`), `/articles` (`pages/ArticlesPage.tsx`: `getArticles(skip)` in `api/articles.ts`, 16 per load, next on scroll; «Читати» links to `/articles/:fileName`), `/articles/:fileName` (`pages/ArticlePage.tsx`: `getArticleHtml` → admin-written HTML rendered as is, styled by `.article-content` in `index.css`), `/video-photo-gallery` (`pages/VideoPhotoGalleryPage.tsx`: first 12 from `getGalleryPublications`, the next 12 on scroll via `loadMoreGalleryPublications`; `api/gallery.ts` also fetches `/video-photo-gallery/:id` per publication for all its files) in `components/gallery/GalleryCard.tsx` with `MediaSlider` over photos and videos; a photo click opens `MediaLightbox` (full-screen `MediaSlider` over the same publication); no link to `/video-photo-gallery/:id` until that page is ported). `BasketButton` is the shared add-to-basket button. `/basket` (`pages/BasketPage.tsx` + `components/basket/`): items with counts, total, order form → `createOrder` in `api/orders.ts` (POST `/buy`). `hooks/useInfiniteList.ts` is the infinite scroll for simple lists (gallery, articles): `useInfiniteList(initialItems, loadMore(skip), pageSize)`; `LoadingMore` is its spinner. `ProductsGrid` renders a list of `ProductCard`s with the "nothing found" message.
- `src/layouts/DefaultLayout.tsx`: NavBar on top, `SideMenu` on the left, `<Outlet />` on the right.
- `src/components/SideMenu.tsx`: left menu (Головна, rubrics or rubric types from the API, Кошик, Статті, Галерея). Open state is `ui.sideMenuOpen` in Redux (`src/store/slices/uiSlice.ts`): open by default on desktop (>= 1024px), closed on phones; toggled by the burger button at the left of the NavBar. On phones it overlays the page and closes on link click or backdrop tap.
- `src/pages/`: page components. `src/components/`: shared components (`NavBar`, `SearchBar`, `SideMenu`, `ProductCard` = catalog card with add-to-basket, `ImageSlider` = swipeable image slider). Search (`hooks/useProductSearch.ts`, NavBar on desktop, side menu on phones) navigates to `/?search=<name>`; `HomePage` then loads `searchProductsByName` (GET `/products/by-name?name=`) instead of `getProducts`.
- `src/hooks/usePageData.ts`: load page data with `const { data } = usePageData(getX, [deps])`; it shows the global loader (`GlobalLoader`, driven by `ui.pendingPageLoads` in Redux) while loading and ignores stale responses. Use it for every page-level request.
- `src/store/`: Redux. `index.ts` is the store, `hooks.ts` has typed `useAppDispatch` / `useAppSelector`, `slices/` holds the slices (`basketSlice.ts`, `uiSlice.ts`).
- `src/store/slices/basketSlice.ts`: basket slice (pure, no `localStorage`); items are `BasketItem` (`Product` + `count`). `storage/basketStorage.ts` normalizes stored items on load, including the old Vue format.
- `src/storage/`: storage logic. `localStorage.ts` has generic JSON read/write; `basketStorage.ts` loads/saves the basket under key `basket` (same as the Vue client); `basketPersistence.ts` is Redux listener middleware that saves the basket after basket actions. The store restores it via `preloadedState`. Components never touch `localStorage`.
- `src/api/`: all backend requests. `client.ts` is the axios instance (baseURL `API_URL + "api"`); one file per entity (`rubrics.ts`, ...).
- `src/constants.ts`: `API_URL` (from `VITE_API_URL`, defaults to `http://localhost:3000/`).
- Import alias `@` points to `src/`.
- Filters: `ProductFiltersForm` (price from/to + slider, availability status) sits in the side menu on product list pages and applies only on "Застосувати". State is the `filters` Redux slice (`applied`, `priceRange`); it resets on any navigation. List pages use `hooks/useProductList.ts`, which calls `getProductList` (by-filters when filters are applied, otherwise the list's own endpoint) and stores the unfiltered price range.
- Infinite scroll: list pages load the first page via `useProductList` and render `InfiniteProductsGrid` with a filter (`rubricId` / `typeId` / `name`); `hooks/useInfiniteProducts.ts` fetches next pages with `loadMoreProducts` (GET `/products/load-more`, page size 16) when a sentinel under the grid comes into view.
