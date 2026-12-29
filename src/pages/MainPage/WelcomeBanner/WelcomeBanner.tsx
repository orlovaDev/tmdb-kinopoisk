import { useMemo, useState } from "react"
import Skeleton from "react-loading-skeleton"
import { useNavigate } from "react-router"
import { SearchForm } from "@/common/components"
import { Path } from "@/common/constants"
import { useGetMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import s from "./WelcomeBanner.module.css"

const BACKDROP_BASE_URL = `${import.meta.env.VITE_IMAGE_BASE_URL}/w1280`

export const WelcomeBanner = () => {
  const [query, setQuery] = useState("")
  const [randomSeed] = useState(() => Math.random())
  const navigate = useNavigate()
  const { data, isLoading } = useGetMoviesByCategoryQuery({ category: "popular" })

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

  if (isLoading) {
    return (
      <section className={s.heroSection}>
        <Skeleton height="100%" width="100%" borderRadius={16} />
      </section>
    )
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
