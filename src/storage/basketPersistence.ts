import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit"
import type { RootState } from "@/store"
import { addProduct, clearBasket, removeProduct, setProductCount, setProducts } from "@/store/slices/basketSlice"
import { saveBasket } from "./basketStorage"

// Redux middleware: after any basket action, write the basket state to localStorage.
// Components never touch localStorage; they only dispatch basket actions.
export const basketPersistence = createListenerMiddleware()

basketPersistence.startListening({
  matcher: isAnyOf(addProduct, setProductCount, removeProduct, setProducts, clearBasket),
  effect: (_action, api) => {
    saveBasket((api.getState() as RootState).basket.items)
  },
})
