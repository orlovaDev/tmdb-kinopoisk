import { useMemo } from "react"
import { useAppDispatch, useAppSelector } from "@/common/hooks"
import type { Movie } from "@/features/movies/api/moviesApi.types.ts"
import { selectFavoriteMovies, toggleFavoriteAC } from "@/features/favorites/model/favoritesSlice.ts"

export const useFavorites = () => {
  const favoriteMovies = useAppSelector(selectFavoriteMovies)
  const dispatch = useAppDispatch()

  const favoriteIds = useMemo(() => new Set(favoriteMovies.map(movie => movie.id)), [favoriteMovies])

  const isFavorite = (movieId: number) => favoriteIds.has(movieId)

  const toggleFavorite = (movie: Movie) => {
    dispatch(toggleFavoriteAC(movie))
  }

  return { favoriteMovies, isFavorite, toggleFavorite }
}
