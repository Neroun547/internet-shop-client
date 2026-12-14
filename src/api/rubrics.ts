import type { MenuLink } from "@/types/menu"
import api from "./client"

// Backend response shapes.
interface RubricDto {
  id: number
  name: string
}

interface RubricTypeDto {
  id: number
  name: string
}

// GET /rubrics → side menu links to each rubric's page.
export async function getRubricLinks(): Promise<MenuLink[]> {
  const { data } = await api.get<RubricDto[]>("/rubrics")
  return data.map((rubric) => ({
    title: rubric.name,
    to: `/products/by-rubrics/${rubric.id}`,
  }))
}

// GET /rubrics/rubrics-types/:rubricId → side menu links to each product type of the rubric.
export async function getRubricTypeLinks(rubricId: string): Promise<MenuLink[]> {
  const { data } = await api.get<RubricTypeDto[]>(`/rubrics/rubrics-types/${rubricId}`)
  return data.map((type) => ({
    title: type.name,
    to: `/products/by-type/${type.id}/?rubricId=${rubricId}`,
  }))
}
