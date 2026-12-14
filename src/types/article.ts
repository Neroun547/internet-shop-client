// Article as the UI uses it (articles list). Built by the mappers in src/api/articles.ts.
export interface Article {
  id: number
  name: string
  theme: string
  authors: string
  // Already formatted by the backend, e.g. "грудень 14-го 2026, 11:26 вечора".
  createdAt: string
  // Name of the article's HTML file; GET /articles/:fileName returns its content.
  fileName: string
}
