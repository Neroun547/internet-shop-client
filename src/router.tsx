import { createBrowserRouter } from "react-router"
import DefaultLayout from "@/layouts/DefaultLayout"
import ArticlePage from "@/pages/ArticlePage"
import ArticlesPage from "@/pages/ArticlesPage"
import BasketPage from "@/pages/BasketPage"
import HomePage from "@/pages/HomePage"
import NotFoundPage from "@/pages/NotFoundPage"
import ProductPage from "@/pages/products/ProductPage"
import ProductsByRubricPage from "@/pages/products/ProductsByRubricPage"
import ProductsByTypePage from "@/pages/products/ProductsByTypePage"
import VideoPhotoGalleryPage from "@/pages/VideoPhotoGalleryPage"

// Routes mirror the Vue client's file-based routes; remaining pages
// (gallery publication) will be added as they are ported.
export const router = createBrowserRouter([
  {
    element: <DefaultLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/basket", element: <BasketPage /> },
      { path: "/products/by-rubrics/:id", element: <ProductsByRubricPage /> },
      { path: "/products/by-type/:id", element: <ProductsByTypePage /> },
      { path: "/products/:id", element: <ProductPage /> },
      { path: "/articles", element: <ArticlesPage /> },
      { path: "/articles/:fileName", element: <ArticlePage /> },
      { path: "/video-photo-gallery", element: <VideoPhotoGalleryPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])
