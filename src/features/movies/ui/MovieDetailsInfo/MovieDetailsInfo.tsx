import s from "./MovieDetailsInfo.module.css"
import { Button } from "@/common/components"
import fallbackPoster from "@/assets/no-poster.svg"
import { useNavigate } from "react-router"
import type { MovieDetails } from "@/features/movies/api/moviesApi.types.ts"
import { RatingBadge } from "@/features/movies/ui"

type MovieDetailsInfoProps = {
  movie: MovieDetails
}

const POSTER_BASE_URL = `${import.meta.env.VITE_IMAGE_BASE_URL}/w500`

const formatRuntime = (minutes: number | null) => {
  if (!minutes) return "—"
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}

export const MovieDetailsInfo = ({ movie }: MovieDetailsInfoProps) => {
  const navigate = useNavigate()

  const posterUrl = movie.poster_path ? `${POSTER_BASE_URL}${movie.poster_path}` : fallbackPoster
  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : "—"

  return (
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
  )
}
