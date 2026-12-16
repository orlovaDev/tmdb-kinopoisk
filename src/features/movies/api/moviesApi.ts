import { baseApi } from "@/app/api/baseApi"
import type { MovieCategory, MoviesResponse } from "@/features/movies/api/moviesApi.types.ts"

export const moviesApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getMoviesByCategory: build.query<MoviesResponse, { category: MovieCategory; page?: number }>({
      query: ({ category, page = 1 }) => ({
        url: `/movie/${category}`,
        params: { page },
      }),
      providesTags: ["Movies"],
    }),
  }),
})

export const { useGetMoviesByCategoryQuery } = moviesApi
