import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "@/store"
import type { BasketItem } from "@/types/basket"
import type { Product } from "@/types/product"

export interface BasketState {
  items: BasketItem[]
}

const initialState: BasketState = {
  items: [],
}

const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addProduct(state, action: PayloadAction<Product>) {
      if (!state.items.some((item) => item.id === action.payload.id)) {
        state.items.push({ ...action.payload, count: 1 })
      }
    },
    setProductCount(state, action: PayloadAction<{ id: Product["id"]; count: number }>) {
      const item = state.items.find((i) => i.id === action.payload.id)
      if (item) {
        item.count = Math.max(1, Math.floor(action.payload.count) || 1)
      }
    },
    removeProduct(state, action: PayloadAction<Product["id"]>) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    setProducts(state, action: PayloadAction<BasketItem[]>) {
      state.items = action.payload
    },
    clearBasket(state) {
      state.items = []
    },
  },
})

export const { addProduct, setProductCount, removeProduct, setProducts, clearBasket } = basketSlice.actions
export default basketSlice.reducer

export const selectBasketItems = (state: RootState) => state.basket.items
// Number of different products (shown on the NavBar badge).
export const selectBasketCount = (state: RootState) => state.basket.items.length
export const selectIsInBasket = (id: Product["id"]) => (state: RootState) =>
  state.basket.items.some((item) => item.id === id)
export const selectBasketTotal = createSelector([selectBasketItems], (items) =>
  items.reduce((sum, item) => sum + (item.price ?? 0) * item.count, 0),
)
