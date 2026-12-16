import { useState } from "react"
import { useSearchParams } from "react-router"
import { Container, SearchForm } from "@/common/components"
import s from "./SearchPage.module.css"

export const SearchPage = () => {
  // 1. Читаем и обновляем query-параметры URL (?query=...)
  const [searchParams, setSearchParams] = useSearchParams()
  const queryParam = searchParams.get("query") ?? ""

  // 2. Локальный стейт для инпута + запоминаем предыдущий queryParam из URL
  const [inputValue, setInputValue] = useState(queryParam)
  const [prevQueryParam, setPrevQueryParam] = useState(queryParam)

  // 3. Если URL изменился извне (например, кнопкой "Назад"), синхронизируем инпут без useEffect
  if (queryParam !== prevQueryParam) {
    setPrevQueryParam(queryParam)
    setInputValue(queryParam)
  }

  // 4. Обработчик ввода текста (если нажали на крестик и поле очистилось — сбрасываем URL)
  const handleInputChange = (value: string) => {
    setInputValue(value)
    if (value === "") {
      setSearchParams({})
    }
  }

  // 5. При отправке формы записываем новый запрос в URL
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
