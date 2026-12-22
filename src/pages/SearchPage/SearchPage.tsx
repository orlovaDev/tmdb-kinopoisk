import { useState } from "react"
import { useSearchParams } from "react-router"
import { Container, SearchForm } from "@/common/components"
import s from "./SearchPage.module.css"

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryParam = searchParams.get("query") ?? ""

  const [inputValue, setInputValue] = useState(queryParam)
  const [prevQueryParam, setPrevQueryParam] = useState(queryParam)

  if (queryParam !== prevQueryParam) {
    setPrevQueryParam(queryParam)
    setInputValue(queryParam)
  }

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

  return (
    <Container>
      <section className={s.page}>
        <h1 className={s.title}>Search Results</h1>

        <SearchForm value={inputValue} onChange={handleInputChange} onSubmit={handleSearch} className={s.formWrapper} />

        {!queryParam ? (
          <p className={s.emptyMessage}>Enter a movie title to start searching.</p>
        ) : (
          <div className={s.results}>
            <h2 className={s.resultsTitle}>Results for "{queryParam}"</h2>
          </div>
        )}
        <div>
          {/*movies.length === 0*/}
          <p className="emptyMessage">No matches found for "{queryParam}".</p>
        </div>
      </section>
    </Container>
  )
}
