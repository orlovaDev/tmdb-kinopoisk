import { skipToken } from "@reduxjs/toolkit/query"
import { useParams } from "react-router"
import { Container } from "@/common/components"
import {
  useGetMovieCreditsQuery,
  useGetMovieDetailsQuery,
  useGetSimilarMoviesQuery,
} from "@/features/movies/api/moviesApi"
import { MovieCast, SimilarMovies } from "@/features/movies/ui"
import s from "./MovieDetailsPage.module.css"
import { MovieDetailsInfo } from "@/features/movies/ui/MovieDetailsInfo/MovieDetailsInfo.tsx"

export const MovieDetailsPage = () => {
  const { id } = useParams<{ id: string }>()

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

  const castList = credits?.cast.slice(0, 6) ?? []
  const similarMovies = similar?.results.slice(0, 6) ?? []

  return (
    <Container>
      <section className={s.section}>
        <MovieDetailsInfo movie={movie} />
        <MovieCast cast={castList} />
        <SimilarMovies movies={similarMovies} />
      </section>
    </Container>
  )
}
