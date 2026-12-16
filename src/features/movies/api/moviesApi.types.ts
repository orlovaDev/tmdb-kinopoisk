export type MovieCategory = "popular" | "top_rated" | "upcoming" | "now_playing"

export type Movie = {
  id: number
  title: string
  backdrop_path: string | null
  poster_path: string | null
  vote_average: number
  release_date: string
  overview: string
}

export type MoviesResponse = {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}
