import { skipToken } from "@reduxjs/toolkit/query"
import { useNavigate, useParams } from "react-router"
import fallbackPoster from "@/assets/no-poster.svg"
import { Button, Container } from "@/common/components"
import {
  useGetMovieCreditsQuery,
  useGetMovieDetailsQuery,
  useGetSimilarMoviesQuery,
} from "@/features/movies/api/moviesApi"
import { MoviesGrid } from "@/features/movies/ui"
import s from "./MovieDetailsPage.module.css"
import { RatingBadge } from "@/features/movies/ui/RatingBadge/RatingBadge.tsx"

const POSTER_BASE_URL = `${import.meta.env.VITE_IMAGE_BASE_URL}/w500`
const AVATAR_BASE_URL = `${import.meta.env.VITE_IMAGE_BASE_URL}/w185`

const formatRuntime = (minutes: number | null) => {
  if (!minutes) return "—"
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}

export const MovieDetailsPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: movie, isLoading, isError } = useGetMovieDetailsQuery(id ?? skipToken)
  const { data: credits } = useGetMovieCreditsQuery(id ?? skipToken)
  const { data: similar } = useGetSimilarMoviesQuery(id ?? skipToken)

  if (isLoading) {
    return (
      <Container>
        <p>Loading...</p>
      </Container>
    )
  }

  if (isError || !movie) {
    return (
      <Container>
        <p>Movie not found.</p>
      </Container>
    )
  }

  const posterUrl = movie.poster_path ? `${POSTER_BASE_URL}${movie.poster_path}` : fallbackPoster
  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : "—"

  const castList = credits?.cast.slice(0, 6) ?? []
  const similarMovies = similar?.results.slice(0, 6) ?? []

  return (
    <Container>
      <section className={s.section}>
        <div className={s.content}>
          <div className={s.wrapper}>
            <img src={posterUrl} alt={`${movie.title} poster`} className={s.image} />
          </div>
          <div className={s.details}>
            <header className={s.header}>
              <div className={s.top}>
                <h1 className={s.title}>{movie.title}</h1>
                <Button type="button" variant="primary" size="small" className={s.button} onClick={() => navigate(-1)}>
                  Back
                </Button>
              </div>
              <div className={s.meta}>
                <span className={s.metaItem}>Release year: {releaseYear}</span>
                <RatingBadge rating={movie.vote_average} />
                <span className={s.metaItem}>Runtime: {formatRuntime(movie.runtime)}</span>
              </div>
            </header>

            <p className={s.text}>{movie.overview || "No description available."}</p>

            {movie.genres.length > 0 && (
              <div className={s.genresSection}>
                <h2 className={s.genresTitle}>Genres</h2>
                <ul className={s.list}>
                  {movie.genres.map(genre => (
                    <li key={genre.id} className={s.item}>
                      {genre.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {castList.length > 0 && (
          <section className={s.castSection}>
            <div className={s.castHeader}>
              <h2 className={s.castTitle}>Cast</h2>
            </div>
            <div className={s.grid}>
              {castList.map(actor => (
                <article key={actor.id} className={s.card}>
                  <div className={s.avatarFrame}>
                    <img
                      className={s.avatar}
                      alt={`${actor.name} portrait`}
                      loading="lazy"
                      src={actor.profile_path ? `${AVATAR_BASE_URL}${actor.profile_path}` : fallbackPoster}
                    />
                  </div>
                  <div className={s.info}>
                    <p className={s.name}>{actor.name}</p>
                    <p className={s.character}>{actor.character}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {similarMovies.length > 0 && (
          <section className={s.similarMoviesSection}>
            <div className={s.similarMoviesHeader}>
              <h2 className={s.similarMoviesTitle}>Similar Movies</h2>
            </div>
            <MoviesGrid movies={similarMovies} className={s.similarGrid} />
          </section>
        )}
      </section>
    </Container>
  )
}
