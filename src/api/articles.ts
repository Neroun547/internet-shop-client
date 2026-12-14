import { isAxiosError } from "axios"
import type { Article } from "@/types/article"
import api from "./client"

// Articles are loaded 16 at a time (as in the Vue client).
export const ARTICLES_PAGE_SIZE = 16

// Article as GET /articles?take=&skip= returns it.
interface ArticleDto {
  id: number
  filename: string
  authors: string
  created_at: string
  updated_at: string
  name: string
  theme: string
  user_id: number
}

function toArticle(dto: ArticleDto): Article {
  return {
    id: dto.id,
    name: dto.name,
    theme: dto.theme,
    authors: dto.authors,
    createdAt: dto.created_at,
    fileName: dto.filename,
  }
}

// GET /articles?take=16&skip= → a page of articles starting after `skip` (0 for the first page).
export async function getArticles(skip = 0): Promise<Article[]> {
  const { data } = await api.get<ArticleDto[]>("/articles", {
    params: { take: ARTICLES_PAGE_SIZE, skip },
  })
  return data.map(toArticle)
}

// GET /articles/:fileName → the article's HTML (written in the admin panel),
// or null when it does not exist (404). Other errors are thrown.
export async function getArticleHtml(fileName: string): Promise<string | null> {
  try {
    const { data } = await api.get<string>(`/articles/${encodeURIComponent(fileName)}`, { responseType: "text" })
    return data
  } catch (err) {
    if (isAxiosError(err) && err.response?.status === 404) return null
    throw err
  }
}
