import { baseApi } from "@/app/api/baseApi"
import {
  type DiscoverMoviesParams,
  type GenresResponse,
  genresResponseSchema,
  type MovieCategory,
  type MovieCreditsResponse,
  movieCreditsResponseSchema,
  type MovieDetails,
  movieDetailsSchema,
  type MoviesResponse,
  moviesResponseSchema,
} from "@/features/movies/api/moviesApi.types.ts"

export const moviesApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getMoviesByCategory: build.query<MoviesResponse, { category: MovieCategory; page?: number }>({
      query: ({ category, page = 1 }) => ({
        url: `/movie/${category}`,
        params: { page },
      }),
      responseSchema: moviesResponseSchema,
      providesTags: ["Movies"],
    }),
    searchMovies: build.query<MoviesResponse, { query: string; page?: number }>({
      query: ({ query, page = 1 }) => ({
        url: `/search/movie`,
        params: { query, page },
      }),
      responseSchema: moviesResponseSchema,
      providesTags: ["Movies"],
    }),
    getMovieDetails: build.query<MovieDetails, string>({
      query: id => `/movie/${id}`,
      responseSchema: movieDetailsSchema,
      providesTags: ["Movies"],
    }),
    getMovieCredits: build.query<MovieCreditsResponse, string>({
      query: id => `/movie/${id}/credits`,
      responseSchema: movieCreditsResponseSchema,
      providesTags: ["Movies"],
    }),
    getSimilarMovies: build.query<MoviesResponse, string>({
      query: id => `/movie/${id}/similar`,
      responseSchema: moviesResponseSchema,
      providesTags: ["Movies"],
    }),
    getGenres: build.query<GenresResponse, void>({
      query: () => `/genre/movie/list`,
      responseSchema: genresResponseSchema,
    }),
    discoverMovies: build.query<MoviesResponse, DiscoverMoviesParams>({
      query: params => ({
        url: `/discover/movie`,
        params,
      }),
      responseSchema: moviesResponseSchema,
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
