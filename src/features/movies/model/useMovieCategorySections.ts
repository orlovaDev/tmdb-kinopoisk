import { useGetMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import { MOVIE_CATEGORIES } from "@/features/movies/model/movieCategories"

export const useMovieCategorySections = () => {
  const { data: popularData } = useGetMoviesByCategoryQuery({ category: "popular" })
  const { data: topRatedData } = useGetMoviesByCategoryQuery({ category: "top_rated" })
  const { data: upcomingData } = useGetMoviesByCategoryQuery({ category: "upcoming" })
  const { data: nowPlayingData } = useGetMoviesByCategoryQuery({ category: "now_playing" })

  const dataByCategory = {
    popular: popularData,
    top_rated: topRatedData,
    upcoming: upcomingData,
    now_playing: nowPlayingData,
  }

  const sections = MOVIE_CATEGORIES.map(item => ({
    ...item,
    data: dataByCategory[item.category],
  }))

  return { sections }
}
