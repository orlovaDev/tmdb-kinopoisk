import { getCategoryPath } from "@/common/constants"
import type { MovieCategory } from "@/features/movies/api/moviesApi.types"

export type MovieCategoryItem = {
  category: MovieCategory
  to: string
  label: string
}

export const MOVIE_CATEGORIES: MovieCategoryItem[] = [
  { category: "popular", to: getCategoryPath("popular"), label: "Popular Movies" },
  { category: "top_rated", to: getCategoryPath("top_rated"), label: "Top Rated Movies" },
  { category: "upcoming", to: getCategoryPath("upcoming"), label: "Upcoming Movies" },
  { category: "now_playing", to: getCategoryPath("now_playing"), label: "Now Playing Movies" },
]
