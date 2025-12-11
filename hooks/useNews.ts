import { Article, fetchNews } from "@/api/news"
import { useCallback, useState } from "react"

const PAGE_SIZE = 10

export const useNews = ()  => {
  const [query, setQuery] = useState<string>("")
  const [articles, setArticles] = useState<Article[]>([])
  const [firstLoading, setFirstLoading] = useState<boolean>(false)
  const [hasMore, setHasMore] = useState<boolean>(true)
  const [loadingMore, setLoadingMore] = useState<boolean>(false)
  const [page, setPage] = useState<number>(1)
  const onSearch = useCallback(async () => {
    if (!query) return
    setFirstLoading(true)
    const {articles, totalResults} = await fetchNews(query,page,PAGE_SIZE)
    setArticles(articles)
    setFirstLoading(false)
  },[query])


  const onClear = async () => {
    setArticles([])
    setHasMore(true)
    setLoadingMore(false)
    setFirstLoading(false)
    setPage(1)
    setQuery("")
  }

  const loadMore = async () => {
    if(loadingMore || !hasMore) return;

    setLoadingMore(true)

    const nextPage = page + 1

    const result = await fetchNews(query, nextPage, PAGE_SIZE)

    setArticles((prev) => [...prev, ...result.articles])
    setPage(nextPage)
    setLoadingMore(false)

    console.log(articles.length)
    setHasMore(articles.length == PAGE_SIZE)
  }

  return {
    query,
    setQuery,
    firstLoading,
    setFirstLoading,
    articles,
    setArticles,
    hasMore,
    setHasMore,
    loadingMore,
    setLoadingMore,
    loadMore,
    onSearch,
    onClear
  }
}