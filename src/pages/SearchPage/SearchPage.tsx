import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import { SearchForm } from "@/common/components"
import layout from "@/common/styles/layout.module.css"
import s from "./SearchPage.module.css"

export const SearchPage = () => {
  // 1. Читаем и обновляем query-параметры URL (?query=...)
  const [searchParams, setSearchParams] = useSearchParams()
  const queryParam = searchParams.get("query") ?? ""

  // 2. Локальный стейт для текста внутри инпута
  const [inputValue, setInputValue] = useState(queryParam)

  // 3. Если URL изменился извне (например, кнопкой "Назад"), обновляем инпут
  useEffect(() => {
    setInputValue(queryParam)
  }, [queryParam])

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
    <div className={layout.wrapper}>
      <div className={layout.container}>
        <section className={s.page}>
          <h1 className={s.title}>Search Results</h1>

          <SearchForm
            value={inputValue}
            onChange={handleInputChange}
            onSubmit={handleSearch}
            className={layout.formWrapper}
          />

          {!queryParam ? (
            <p className={s.emptyMessage}>Enter a movie title to start searching.</p>
          ) : (
            <section className={s.results}>
              <div>
                <h2 className={s.resultsTitle}>Results for "{queryParam}"</h2>
              </div>
              {/* Здесь позже будет сетка карточек фильмов по queryParam */}
            </section>
          )}
        </section>
      </div>
    </div>
  )
}
