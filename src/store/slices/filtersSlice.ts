import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { PriceRange } from "@/api/products"
import type { RootState } from "@/store"
import type { ProductFilters } from "@/types/filters"

interface FiltersState {
  // Filters applied with "Застосувати"; null = show the list unfiltered.
  applied: ProductFilters | null
  // Price range of the product list on screen; null when the page has no product list
  // (the filter form is hidden then).
  priceRange: PriceRange | null
}

const initialState: FiltersState = {
  applied: null,
  priceRange: null,
}

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    // null clears the filters ("Скинути фільтри").
    applyFilters(state, action: PayloadAction<ProductFilters | null>) {
      state.applied = action.payload
    },
    setPriceRange(state, action: PayloadAction<PriceRange>) {
      state.priceRange = action.payload
    },
    // Called when the user goes to another page or list.
    resetFilters() {
      return initialState
    },
  },
})

export const { applyFilters, setPriceRange, resetFilters } = filtersSlice.actions
export default filtersSlice.reducer

export const selectAppliedFilters = (state: RootState) => state.filters.applied
export const selectPriceRange = (state: RootState) => state.filters.priceRange
