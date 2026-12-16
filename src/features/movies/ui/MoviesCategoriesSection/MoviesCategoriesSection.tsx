import { getCategoryPath } from "@/common/constants/routerPaths"
import { useGetMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import { MovieCard, MoviesSection } from "@/features/movies/ui"
import s from "./MoviesCategoriesSection.module.css"

export const MoviesCategoriesSection = () => {
  const { data: popularData } = useGetMoviesByCategoryQuery({ category: "popular" })
  const { data: topRatedData } = useGetMoviesByCategoryQuery({ category: "top_rated" })
  const { data: upcomingData } = useGetMoviesByCategoryQuery({ category: "upcoming" })
  const { data: nowPlayingData } = useGetMoviesByCategoryQuery({ category: "now_playing" })

  return (
    <div className={s.sections}>
      <MoviesSection title="Popular Movies" viewMoreTo={getCategoryPath("popular")}>
        {popularData?.results.slice(0, 6).map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </MoviesSection>

      <MoviesSection title="Top Rated Movies" viewMoreTo={getCategoryPath("top_rated")}>
        {topRatedData?.results.slice(0, 6).map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </MoviesSection>

      <MoviesSection title="Upcoming Movies" viewMoreTo={getCategoryPath("upcoming")}>
        {upcomingData?.results.slice(0, 6).map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </MoviesSection>

      <MoviesSection title="Now Playing Movies" viewMoreTo={getCategoryPath("now_playing")}>
        {nowPlayingData?.results.slice(0, 6).map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </MoviesSection>
    </div>
  )
}
