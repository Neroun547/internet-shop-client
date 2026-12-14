import { API_URL } from "@/constants"
import type { ProductFilters } from "@/types/filters"
import type { Product } from "@/types/product"
import { isAxiosError } from "axios"
import api from "./client"

// Product as the backend returns it for catalog cards
// (see parseProductsForLoadCards in the internet-shop API).
interface ProductCardDto {
  id: number
  name: string
  description: string
  price: number | null
  available: boolean | number
  type: string
  num: number
  user_id: number
  rubric_id: number
  file_name: string | null
  partner: boolean
  productsImages?: ProductImageDto[]
}

interface ProductImageDto {
  id: number
  file_name: string
  product_id: number
}

const imageUrl = (fileName: string) => `${API_URL}images/${fileName}`

function toProduct(dto: ProductCardDto): Product {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    type: dto.type,
    price: dto.price,
    // SQLite returns 0/1 here.
    available: Boolean(dto.available),
    images: dto.productsImages?.length
      ? dto.productsImages.map((image) => imageUrl(image.file_name))
      : dto.file_name
        ? [imageUrl(dto.file_name)]
        : [],
    isPartner: dto.partner,
  }
}

// GET /products → first page of the catalog (the backend returns up to 16 products).
export async function getProducts(): Promise<Product[]> {
  const { data } = await api.get<ProductCardDto[]>("/products")
  return data.map(toProduct)
}

export interface PriceRange {
  min: number | null
  max: number | null
}

export interface ProductsPage {
  products: Product[]
  // Lowest and highest price among these products (rubric or type), for the price filter.
  priceRange: PriceRange
}

interface ProductsPageDto {
  products: ProductCardDto[]
  minPrice: number | null
  maxPrice: number | null
}

function toProductsPage(dto: ProductsPageDto): ProductsPage {
  return {
    products: dto.products.map(toProduct),
    priceRange: { min: dto.minPrice, max: dto.maxPrice },
  }
}

// GET /products/by-rubrics/:rubricId → first page of the rubric's products and its price range.
// rubricId 0 means all products.
export async function getProductsByRubric(rubricId: number | string): Promise<ProductsPage> {
  const { data } = await api.get<ProductsPageDto>(`/products/by-rubrics/${rubricId}`)
  return toProductsPage(data)
}

// GET /products/by-type/:typeId → first page of products of one product type and its price range.
// typeId is a rubric type id (as in the side menu links); the backend also accepts a legacy type name.
export async function getProductsByType(typeId: number | string): Promise<ProductsPage> {
  const { data } = await api.get<ProductsPageDto>(`/products/by-type/${typeId}`)
  return toProductsPage(data)
}

// Single product as GET /products/:id returns it.
interface ProductDetailsDto {
  id: number
  num: number
  name: string
  description: string
  price: number | null
  type: string
  available: boolean | number
  images: string[]
  // true when the product belongs to a partner
  role: boolean
  rubric_id: number
}

// GET /products/:id → one product, or null when it does not exist (404).
export async function getProduct(id: number | string): Promise<Product | null> {
  try {
    const { data } = await api.get<ProductDetailsDto>(`/products/${id}`)
    return {
      id: data.id,
      name: data.name,
      description: data.description,
      type: data.type,
      price: data.price,
      available: Boolean(data.available),
      images: data.images.map(imageUrl),
      isPartner: data.role,
    }
  } catch (err) {
    if (isAxiosError(err) && (err.response?.status === 404 || err.response?.status === 400)) return null
    throw err
  }
}

// GET /products/by-name?name=… → first page of products whose name contains `name`, and their price range.
export async function searchProductsByName(name: string): Promise<ProductsPage> {
  const { data } = await api.get<ProductsPageDto>("/products/by-name", { params: { name } })
  return toProductsPage(data)
}

// Page size of every product list on the backend (PRODUCTS_STEP in the internet-shop API).
export const PRODUCTS_PAGE_SIZE = 16

// Which list to continue: the catalog (nothing set), a rubric, a product type or a name search.
export interface ProductsListFilter {
  rubricId?: number | string
  typeId?: number | string
  name?: string
}

// Query params the backend uses for filters (by-filters and load-more).
function filterParams(filters: ProductFilters) {
  return { available: filters.status, priceFrom: filters.priceFrom, priceTo: filters.priceTo }
}

// rubricId 0 means "all products", which is the same as not sending it.
const rubricParam = (rubricId: ProductsListFilter["rubricId"]) =>
  rubricId && Number(rubricId) !== 0 ? rubricId : undefined

// GET /products/load-more → the next page of a product list, starting after `skip` products,
// with the same filters as its first page.
export async function loadMoreProducts(
  list: ProductsListFilter,
  skip: number,
  filters?: ProductFilters | null,
): Promise<Product[]> {
  const { data } = await api.get<ProductCardDto[]>("/products/load-more", {
    params: {
      skip,
      take: PRODUCTS_PAGE_SIZE,
      rubricId: rubricParam(list.rubricId),
      type: list.typeId || undefined,
      name: list.name || undefined,
      ...(filters ? filterParams(filters) : {}),
    },
  })
  return Array.isArray(data) ? data.map(toProduct) : []
}

// GET /products/by-filters → first page of a product list narrowed by price and availability.
export async function getFilteredProducts(list: ProductsListFilter, filters: ProductFilters): Promise<Product[]> {
  const { data } = await api.get<ProductCardDto[]>("/products/by-filters", {
    params: {
      ...filterParams(filters),
      rubricId: rubricParam(list.rubricId),
      type: list.typeId || undefined,
      searchName: list.name || undefined,
    },
  })
  return Array.isArray(data) ? data.map(toProduct) : []
}

// GET /products/prices/min and /products/prices/max → price range of the whole catalog.
export async function getCatalogPriceRange(): Promise<PriceRange> {
  const [min, max] = await Promise.all([
    api.get<{ value: number | null }>("/products/prices/min"),
    api.get<{ value: number | null }>("/products/prices/max"),
  ])
  return { min: min.data.value, max: max.data.value }
}

// First page of any product list: the catalog, a rubric, a type or a name search.
// Without filters it also returns the list's price range (for the price filter);
// with filters the range is left out, since it must stay the unfiltered one.
export async function getProductList(
  list: ProductsListFilter,
  filters: ProductFilters | null,
): Promise<{ products: Product[]; priceRange?: PriceRange }> {
  if (filters) return { products: await getFilteredProducts(list, filters) }
  if (list.typeId) return getProductsByType(list.typeId)
  if (list.rubricId !== undefined) return getProductsByRubric(list.rubricId)
  if (list.name) return searchProductsByName(list.name)

  const [products, priceRange] = await Promise.all([getProducts(), getCatalogPriceRange()])
  return { products, priceRange }
}
