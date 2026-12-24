import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { FAVORITES_STORAGE_KEY } from "@/common/constants"
import type { Movie } from "@/features/movies/api/moviesApi.types"

const loadFavoritesFromStorage = (): Movie[] => {
  try {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY)
    return saved ? (JSON.parse(saved) as Movie[]) : []
  } catch {
    return []
  }
}

const saveFavoritesToStorage = (movies: Movie[]) => {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(movies))
  } catch {
    // Игнорируем ошибку, если localStorage недоступен
  }
}

export const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    movies: loadFavoritesFromStorage(),
  },
  reducers: {
    toggleFavoriteAC: (state, action: PayloadAction<Movie>) => {
      const index = state.movies.findIndex(movie => movie.id === action.payload.id)

      if (index !== -1) {
        state.movies.splice(index, 1)
      } else {
        state.movies.unshift(action.payload)
      }

      saveFavoritesToStorage(state.movies)
    },
  },
  selectors: {
    selectFavoriteMovies: state => state.movies,
  },
})

export const { toggleFavoriteAC } = favoritesSlice.actions
export const { selectFavoriteMovies } = favoritesSlice.selectors
export const favoritesReducer = favoritesSlice.reducer
