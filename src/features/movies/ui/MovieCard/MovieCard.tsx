import { Link } from "react-router"
import { Button } from "@/common/components"
import { getMovieDetailsPath } from "@/common/constants/routerPaths"
import type { Movie } from "@/features/movies/api/moviesApi.types"
import s from "./MovieCard.module.css"

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w342"
const FALLBACK_POSTER = "https://placehold.co/342x513/1a2723/929B93?text=No+Poster"

type MovieCardProps = {
  movie: Movie
  isFavorite?: boolean
  onToggleFavorite?: (movie: Movie) => void
}

export const MovieCard = ({ movie, isFavorite = false, onToggleFavorite }: MovieCardProps) => {
  const rating = Number(movie.vote_average.toFixed(1))

  const ratingColorClass = rating >= 7 ? s.high : rating >= 5 ? s.neutral : s.low

  const posterUrl = movie.poster_path ? `${POSTER_BASE_URL}${movie.poster_path}` : FALLBACK_POSTER

  return (
    <article className={s.card}>
      <div className={s.posterFrame}>
        <Link className={s.posterLink} to={getMovieDetailsPath(movie.id)}>
          <img className={s.poster} alt={`${movie.title} poster`} src={posterUrl} loading="lazy" />
          <span className={`${s.ratingBadge} ${ratingColorClass}`} aria-label={`Rating: ${rating}`}>
            {rating}
          </span>
        </Link>

        <Button
          type="button"
          variant="glass"
          size="small"
          className={`${s.favoriteButton} ${isFavorite ? s.favoriteButtonVisible : ""}`}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={() => onToggleFavorite?.(movie)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            className={`${s.favoriteIcon} ${isFavorite ? s.favoriteIconActive : ""}`}
          >
            <path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.27 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.77-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </Button>
      </div>

      <Link className={s.cardTitleLink} to={getMovieDetailsPath(movie.id)}>
        <h3 className={s.cardTitle}>{movie.title}</h3>
      </Link>
    </article>
  )
}
