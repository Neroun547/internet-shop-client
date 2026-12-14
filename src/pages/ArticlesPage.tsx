import { Link } from "react-router"
import { ARTICLES_PAGE_SIZE, getArticles } from "@/api/articles"
import LoadingMore from "@/components/LoadingMore"
import { useInfiniteList } from "@/hooks/useInfiniteList"
import { usePageData } from "@/hooks/usePageData"
import type { Article } from "@/types/article"

// /articles: list of articles, newest first; the next 16 load on scroll.
export default function ArticlesPage() {
  const { data, error } = usePageData(() => getArticles(0))

  if (error) {
    return <h2 className="mt-10 text-center text-xl">Не вдалося завантажити статті</h2>
  }
  if (!data) return null

  return <ArticlesList initialArticles={data} />
}

function ArticlesList({ initialArticles }: { initialArticles: Article[] }) {
  const { items: articles, sentinelRef, loadingMore } = useInfiniteList(initialArticles, getArticles, ARTICLES_PAGE_SIZE)

  if (articles.length === 0) {
    return <h2 className="mt-10 text-center text-xl">Статей поки немає</h2>
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-2xl font-semibold">Статті</h1>
      <ul className="flex flex-col gap-4">
        {articles.map((article) => (
          <li key={article.id}>
            <article className="rounded-lg bg-gray-50 px-5 py-4 shadow">
              <h2 className="text-lg font-medium">{article.name}</h2>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 text-sm text-gray-600">
                {article.theme && (
                  <>
                    <dt>Тема:</dt>
                    <dd>{article.theme}</dd>
                  </>
                )}
                {article.createdAt && (
                  <>
                    <dt>Дата:</dt>
                    <dd>{article.createdAt}</dd>
                  </>
                )}
                {article.authors && (
                  <>
                    <dt>Автори:</dt>
                    <dd>{article.authors}</dd>
                  </>
                )}
              </dl>
              <div className="mt-3 flex justify-end">
                <Link
                  to={`/articles/${encodeURIComponent(article.fileName)}`}
                  className="rounded bg-brand px-5 py-2 font-medium text-black hover:brightness-95"
                >
                  Читати
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <div ref={sentinelRef} aria-hidden="true" />
      {loadingMore && <LoadingMore />}
    </div>
  )
}
