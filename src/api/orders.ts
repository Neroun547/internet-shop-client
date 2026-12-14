import type { BasketItem } from "@/types/basket"
import api from "./client"

export interface OrderForm {
  firstName: string
  lastName: string
  // Telegram, WhatsApp, Viber, phone number, etc.
  contactInfo: string
  remark: string
}

// Body of POST /buy (AddOrderDto in the internet-shop API).
interface AddOrderDto {
  products: { id: number; count: number }[]
  first_name: string
  last_name: string
  contact_info: string
  remark: string
}

// POST /buy → places an order for the basket items. The backend saves one order row per product
// and emails the sellers.
export async function createOrder(items: BasketItem[], form: OrderForm): Promise<void> {
  const body: AddOrderDto = {
    products: items.map((item) => ({ id: item.id, count: item.count })),
    first_name: form.firstName.trim(),
    last_name: form.lastName.trim(),
    contact_info: form.contactInfo.trim(),
    remark: form.remark.trim(),
  }
  await api.post("/buy", body)
}
