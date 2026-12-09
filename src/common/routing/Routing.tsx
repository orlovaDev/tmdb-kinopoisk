import { Route, Routes } from "react-router"
import { Path } from "@/common/constants"
import {
  CategoryMoviesPage,
  FavoritesPage,
  FilteredMoviesPage,
  MainPage,
  MovieDetailsPage,
  NotFoundPage,
  SearchPage,
} from "@/pages"

export const Routing = () => (
  <Routes>
    <Route path={Path.Main} element={<MainPage />} />
    <Route path={Path.CategoryMovies} element={<CategoryMoviesPage />} />
    <Route path={Path.FilteredMovies} element={<FilteredMoviesPage />} />
    <Route path={Path.Search} element={<SearchPage />} />
    <Route path={Path.Favorites} element={<FavoritesPage />} />
    <Route path={Path.MovieDetails} element={<MovieDetailsPage />} />
    <Route path={Path.NotFound} element={<NotFoundPage />} />
  </Routes>
)
