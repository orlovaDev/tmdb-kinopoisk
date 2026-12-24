import { useState } from "react"
import { useSearchParams } from "react-router"
import { useSearchMoviesQuery } from "@/features/movies/api/moviesApi"

export const useMovieSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryParam = searchParams.get("query") ?? ""

  const [inputValue, setInputValue] = useState(queryParam)
  const [prevQueryParam, setPrevQueryParam] = useState(queryParam)

  if (queryParam !== prevQueryParam) {
    setPrevQueryParam(queryParam)
    setInputValue(queryParam)
  }

  const { data, isFetching } = useSearchMoviesQuery({ query: queryParam }, { skip: !queryParam.trim() })
  const movies = data?.results ?? []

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
    setSearchParams({ query: trimmed })
  }

  return {
    queryParam,
    inputValue,
    movies,
    isFetching,
    handleInputChange,
    handleSearch,
  }
}
