// Product as the UI uses it (catalog cards, basket). Built by the mappers in src/api/products.ts.
export interface Product {
  id: number
  name: string
  description: string
  type: string
  price: number | null
  available: boolean
  // Full image URLs, main image first. Empty when the product has no images.
  images: string[]
  isPartner: boolean
}
