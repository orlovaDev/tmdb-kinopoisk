import { useState } from "react"
import { useSearchParams } from "react-router"
import { useSearchMoviesQuery } from "@/features/movies/api/moviesApi"

export const useMovieSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryParam = searchParams.get("query") ?? ""
  const page = Number(searchParams.get("page")) || 1

  const [inputValue, setInputValue] = useState(queryParam)
  const [prevQueryParam, setPrevQueryParam] = useState(queryParam)

  if (queryParam !== prevQueryParam) {
    setPrevQueryParam(queryParam)
    setInputValue(queryParam)
  }

  const { data, isFetching } = useSearchMoviesQuery({ query: queryParam, page }, { skip: !queryParam.trim() })

  const movies = data?.results ?? []
  const totalPages = data?.total_pages ?? 0

  const handleInputChange = (value: string) => {
    setInputValue(value)
    if (value === "") {
      setSearchParams({})
    }
  }

  const handleSearch = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) {
      setSearchParams({})
      return
    }
    // При новом поиске передаём только query, поэтому page автоматически сбрасывается на 1
    setSearchParams({ query: trimmed })
  }

  const handlePageChange = (newPage: number) => {
    setSearchParams({ query: queryParam, page: String(newPage) })
  }

  return {
    queryParam,
    inputValue,
    movies,
    isFetching,
    handleInputChange,
    handleSearch,
    page,
    totalPages,
    handlePageChange,
  }
}
