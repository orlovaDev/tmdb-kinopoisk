import type { Movie } from "@/features/movies/api/moviesApi.types"
import { MovieCard } from "@/features/movies/ui"
import s from "./MoviesGrid.module.css"
import { useFavorites } from "@/features/favorites/model/useFavorites.ts"

type MoviesGridProps = {
  movies: Movie[]
  className?: string
}

export const MoviesGrid = ({ movies, className }: MoviesGridProps) => {
  const { isFavorite, toggleFavorite } = useFavorites()

  return (
    <div className={`${s.grid} ${className ?? ""}`}>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} isFavorite={isFavorite(movie.id)} onToggleFavorite={toggleFavorite} />
      ))}
    </div>
  )
}
