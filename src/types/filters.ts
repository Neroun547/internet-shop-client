// Availability filter values, as the backend expects them.
export type AvailabilityStatus = "all" | "available" | "not_available"

// Filters from the side menu, applied with the "Застосувати" button.
export interface ProductFilters {
  status: AvailabilityStatus
  priceFrom: number
  priceTo: number
}
