export const Path = {
  Main: "/",
  CategoryMovies: "/movies/:category",
  FilteredMovies: "/filtered",
  Search: "/search",
  Favorites: "/favorites",
  MovieDetails: "/movie/:id",
  NotFound: "*",
} as const

// Необязательно, но удобно для ссылок <Link to={...}>:
export const getCategoryPath = (category: string = "popular") => `/movies/${category}`
export const getMovieDetailsPath = (id: number | string) => `/movie/${id}`
