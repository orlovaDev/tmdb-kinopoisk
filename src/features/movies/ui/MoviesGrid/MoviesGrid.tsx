import type { Movie } from "@/features/movies/api/moviesApi.types"
import { MovieCard } from "@/features/movies/ui"
import s from "./MoviesGrid.module.css"
import { useFavorites } from "@/features/favorites/model/useFavorites.ts"

type MoviesGridProps = {
  movies: Movie[]
}

export const MoviesGrid = ({ movies }: MoviesGridProps) => {
  const { isFavorite, toggleFavorite } = useFavorites()

  return (
    <div className={s.grid}>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} isFavorite={isFavorite(movie.id)} onToggleFavorite={toggleFavorite} />
      ))}
    </div>
  )
}
