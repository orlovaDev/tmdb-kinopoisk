import { baseApi } from "@/app/api/baseApi"
import type {
  DiscoverMoviesParams,
  GenresResponse,
  MovieCategory,
  MovieCreditsResponse,
  MovieDetails,
  MoviesResponse,
} from "@/features/movies/api/moviesApi.types.ts"

export const moviesApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getMoviesByCategory: build.query<MoviesResponse, { category: MovieCategory; page?: number }>({
      query: ({ category, page = 1 }) => ({
        url: `/movie/${category}`,
        params: { page },
      }),
      providesTags: ["Movies"],
    }),
    searchMovies: build.query<MoviesResponse, { query: string; page?: number }>({
      query: ({ query, page = 1 }) => ({
        url: `/search/movie`,
        params: { query, page },
      }),
      providesTags: ["Movies"],
    }),
    getMovieDetails: build.query<MovieDetails, string>({
      query: id => {
        return `/movie/${id}`
      },
      providesTags: ["Movies"],
    }),
    getMovieCredits: build.query<MovieCreditsResponse, string>({
      query: id => `/movie/${id}/credits`,
      providesTags: ["Movies"],
    }),
    getSimilarMovies: build.query<MoviesResponse, string>({
      query: id => `/movie/${id}/similar`,
      providesTags: ["Movies"],
    }),
    getGenres: build.query<GenresResponse, void>({
      query: () => `/genre/movie/list`,
    }),
    discoverMovies: build.query<MoviesResponse, DiscoverMoviesParams>({
      query: params => ({
        url: `/discover/movie`,
        params,
      }),
      providesTags: ["Movies"],
    }),
  }),
})

export const {
  useGetMoviesByCategoryQuery,
  useSearchMoviesQuery,
  useGetMovieDetailsQuery,
  useGetMovieCreditsQuery,
  useGetSimilarMoviesQuery,
  useGetGenresQuery,
  useDiscoverMoviesQuery,
} = moviesApi
