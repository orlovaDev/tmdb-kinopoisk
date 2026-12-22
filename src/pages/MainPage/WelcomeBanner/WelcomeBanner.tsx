import { useMemo, useState } from "react"
import { useNavigate } from "react-router"
import { Path } from "@/common/constants"
import { SearchForm } from "@/common/components"
import { useGetMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import s from "./WelcomeBanner.module.css"

const BACKDROP_BASE_URL = `${import.meta.env.VITE_IMAGE_BASE_URL}/w1280`

export const WelcomeBanner = () => {
  const [query, setQuery] = useState("")
  const [randomSeed] = useState(() => Math.random()) // действует железное правило: код во время рендера (включая код внутри useMemo) должен быть «чистым» (pure), без этого кода ругается ESLint
  // вызывается один раз при первом появлении компонента на экране и запоминает случайное число от 0 до 1 (фон остаётся стабильным до перезагрузки страницы И не меняется при каждой напеч. букве)
  const navigate = useNavigate()
  const { data } = useGetMoviesByCategoryQuery({ category: "popular" })

  const backdropUrl = useMemo(() => {
    const moviesWithBackdrop = data?.results.filter(movie => movie.backdrop_path)
    if (!moviesWithBackdrop || moviesWithBackdrop.length === 0) return ""

    const randomIndex = Math.floor(randomSeed * moviesWithBackdrop.length)
    return `${BACKDROP_BASE_URL}${moviesWithBackdrop[randomIndex].backdrop_path}`
  }, [data, randomSeed])

  const handleSearch = () => {
    if (!query.trim()) return
    navigate(`${Path.Search}?query=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section
      className={s.heroSection}
      style={
        backdropUrl
          ? {
              backgroundImage: `linear-gradient(rgba(4, 21, 45, 0) 0%, rgb(18, 18, 18) 79.17%), url("${backdropUrl}")`,
            }
          : undefined
      }
    >
      <div className={s.content}>
        <h1 className={s.title}>Welcome</h1>
        <h2 className={s.subtitle}>Browse highlighted titles from TMDB</h2>
        <SearchForm value={query} onChange={setQuery} onSubmit={handleSearch} className={s.formWrapper} />
      </div>
    </section>
  )
}
