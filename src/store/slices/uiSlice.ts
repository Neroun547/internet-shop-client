import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "@/store"

// Desktop breakpoint, same as Tailwind's `lg`.
export const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)"

interface UiState {
  sideMenuOpen: boolean
  // Number of page-data requests in flight; the global loader shows while > 0.
  pendingPageLoads: number
}

const initialState: UiState = {
  // Open by default on desktop, closed on phones.
  sideMenuOpen: window.matchMedia(DESKTOP_MEDIA_QUERY).matches,
  pendingPageLoads: 0,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSideMenu(state) {
      state.sideMenuOpen = !state.sideMenuOpen
    },
    setSideMenuOpen(state, action: PayloadAction<boolean>) {
      state.sideMenuOpen = action.payload
    },
    pageLoadStarted(state) {
      state.pendingPageLoads += 1
    },
    pageLoadFinished(state) {
      state.pendingPageLoads = Math.max(0, state.pendingPageLoads - 1)
    },
  },
})

export const { toggleSideMenu, setSideMenuOpen, pageLoadStarted, pageLoadFinished } = uiSlice.actions
export default uiSlice.reducer

export const selectSideMenuOpen = (state: RootState) => state.ui.sideMenuOpen
export const selectIsPageLoading = (state: RootState) => state.ui.pendingPageLoads > 0
