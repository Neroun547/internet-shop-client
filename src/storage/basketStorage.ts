import { API_URL } from "@/constants"
import type { BasketItem } from "@/types/basket"
import { readJson, writeJson } from "./localStorage"

// Same key as the Vue client, so an existing basket carries over.
const BASKET_KEY = "basket"

// Turns a stored item into a BasketItem. Items saved by the old Vue client have
// the raw backend shape (file_name, partner, available as 0/1, no count).
function normalizeItem(raw: unknown): BasketItem | null {
  if (!raw || typeof raw !== "object") return null
  const item = raw as Record<string, unknown>
  if (typeof item.id !== "number") return null

  let images: string[] = []
  if (Array.isArray(item.images)) {
    images = item.images.filter((src): src is string => typeof src === "string")
  } else if (typeof item.file_name === "string") {
    images = [`${API_URL}images/${item.file_name}`]
  }

  return {
    id: item.id,
    name: String(item.name ?? ""),
    description: String(item.description ?? ""),
    type: String(item.type ?? ""),
    price: typeof item.price === "number" ? item.price : null,
    available: Boolean(item.available),
    images,
    isPartner: Boolean(item.isPartner ?? item.partner),
    count: typeof item.count === "number" && item.count >= 1 ? Math.floor(item.count) : 1,
  }
}

export function loadBasket(): BasketItem[] {
  const items = readJson<unknown>(BASKET_KEY, [])
  if (!Array.isArray(items)) return []
  return items.map(normalizeItem).filter((item): item is BasketItem => item !== null)
}

export function saveBasket(items: BasketItem[]): void {
  writeJson(BASKET_KEY, items)
}
