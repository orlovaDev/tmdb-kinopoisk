import { Link } from "react-router"
import type { Movie } from "@/features/movies/api/moviesApi.types.ts"
import s from "./MovieCard.module.css"
import { getMovieDetailsPath } from "@/common/constants"
import fallbackPoster from "@/assets/no-poster.svg"
import { FavoriteButton } from "@/features/favorites/ui/FavoriteButton/FavoriteButton.tsx"

const POSTER_BASE_URL = `${import.meta.env.VITE_IMAGE_BASE_URL}/w342`

type MovieCardProps = {
  movie: Movie
  isFavorite?: boolean
  onToggleFavorite?: (movie: Movie) => void
}

export const MovieCard = ({ movie, isFavorite = false, onToggleFavorite }: MovieCardProps) => {
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "0"

  const ratingColorClass = movie.vote_average >= 7 ? s.high : movie.vote_average >= 5 ? s.neutral : s.low

  const posterUrl = movie.poster_path ? `${POSTER_BASE_URL}${movie.poster_path}` : fallbackPoster

  return (
    <article className={s.card}>
      <div className={s.posterFrame}>
        <Link className={s.posterLink} to={getMovieDetailsPath(movie.id)}>
          <img className={s.poster} alt={`${movie.title} poster`} src={posterUrl} loading="lazy" />
          <span className={`${s.ratingBadge} ${ratingColorClass}`} aria-label={`Rating: ${rating}`}>
            {rating}
          </span>
        </Link>
        <FavoriteButton
          isFavorite={isFavorite}
          onClick={() => onToggleFavorite?.(movie)}
          className={`${s.cardFavoriteButton} ${isFavorite ? s.cardFavoriteButtonVisible : ""}`}
        />
      </div>

      <Link className={s.cardTitleLink} to={getMovieDetailsPath(movie.id)}>
        <h3 className={s.cardTitle}>{movie.title}</h3>
      </Link>
    </article>
  )
}
