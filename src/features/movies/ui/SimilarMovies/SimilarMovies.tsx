import s from "./SimilarMovies.module.css"
import { MoviesGrid } from "@/features/movies/ui"
import type { Movie } from "@/features/movies/api/moviesApi.types.ts"

type SimilarMoviesProps = {
  movies: Movie[]
}

export const SimilarMovies = ({ movies }: SimilarMoviesProps) => {
  if (movies.length > 0) {
    return (
      <section className={s.similarMoviesSection}>
        <div className={s.similarMoviesHeader}>
          <h2 className={s.similarMoviesTitle}>Similar Movies</h2>
        </div>
        <MoviesGrid movies={movies} className={s.similarGrid} />
      </section>
    )
  }
}
