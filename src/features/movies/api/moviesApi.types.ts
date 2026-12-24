export type MovieCategory = "popular" | "top_rated" | "upcoming" | "now_playing"

export type Movie = {
  adult: boolean
  backdrop_path: string | null // (Бэкдроп / Задник)
  genre_ids: number[]
  id: number
  original_language: string
  original_title: string
  overview: string
  popularity: number
  poster_path: string | null //(Постер / Обложка)
  release_date: string
  title: string
  video: boolean
  vote_average: number // рейтинг
  vote_count: number
}

export type MoviesResponse = {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}

export type Genre = {
  id: number
  name: string
}

export type MovieDetails = Movie & {
  runtime: number | null
  genres: Genre[]
}

export type CastMember = {
  id: number
  name: string
  character: string
  profile_path: string | null
}

export type MovieCreditsResponse = {
  id: number
  cast: CastMember[]
}
