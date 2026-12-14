import { Link, useParams } from "react-router"
import { getArticleHtml } from "@/api/articles"
import { usePageData } from "@/hooks/usePageData"

// /articles/:fileName: one article. Its HTML comes from the admin panel and is rendered as is
// (as in the Vue client), so only trusted admins must be able to write articles.
export default function ArticlePage() {
  const { fileName = "" } = useParams()
  const { data: html, error } = usePageData(() => getArticleHtml(fileName), [fileName])

  return (
    <div className="mx-auto w-[90%]">
      <Link to="/articles" className="mb-6 inline-block text-sm text-gray-600 hover:text-black hover:underline">
        ‹ Усі статті
      </Link>

      {error ? (
        <h2 className="mt-10 text-center text-xl">Не вдалося завантажити статтю</h2>
      ) : html === null ? (
        <h2 className="mt-10 text-center text-xl">Статтю не знайдено</h2>
      ) : html !== undefined ? (
        <article className="article-content" dangerouslySetInnerHTML={{ __html: html }} />
      ) : null}
    </div>
  )
}
