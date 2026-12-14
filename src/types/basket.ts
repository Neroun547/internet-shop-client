import type { Product } from "./product"

// A product in the basket with how many of it the customer wants.
export interface BasketItem extends Product {
  count: number
}
