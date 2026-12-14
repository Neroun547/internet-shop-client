import { configureStore } from "@reduxjs/toolkit"
import { basketPersistence } from "@/storage/basketPersistence"
import basketReducer from "@/store/slices/basketSlice"
import filtersReducer from "@/store/slices/filtersSlice"
import uiReducer from "@/store/slices/uiSlice"
import { loadBasket } from "@/storage/basketStorage"

export const store = configureStore({
  reducer: {
    basket: basketReducer,
    ui: uiReducer,
    filters: filtersReducer,
  },
  // Restore the saved basket once, when the store is created.
  preloadedState: {
    basket: { items: loadBasket() },
  },
  middleware: (getDefault) => getDefault().prepend(basketPersistence.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
