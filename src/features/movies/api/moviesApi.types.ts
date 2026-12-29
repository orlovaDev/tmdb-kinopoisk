import { z } from "zod"

export const movieSchema = z.object({
  id: z.number(),
  title: z.string(),
  poster_path: z.string().nullable(),
  backdrop_path: z.string().nullable(),
  overview: z.string(),
  release_date: z.string(),
  vote_average: z.number(),
})

export const moviesResponseSchema = z.object({
  page: z.number(),
  results: z.array(movieSchema),
  total_pages: z.number(),
  total_results: z.number(),
})

export const genreSchema = z.object({
  id: z.number(),
  name: z.string(),
})

export const genresResponseSchema = z.object({
  genres: z.array(genreSchema),
})

export const movieDetailsSchema = movieSchema.extend({
  runtime: z.number().nullable(),
  genres: z.array(genreSchema),
})

export const castMemberSchema = z.object({
  id: z.number(),
  name: z.string(),
  character: z.string(),
  profile_path: z.string().nullable(),
})

export const movieCreditsResponseSchema = z.object({
  id: z.number(),
  cast: z.array(castMemberSchema),
})

// Типы выводятся автоматически
export type Movie = z.infer<typeof movieSchema>
export type MoviesResponse = z.infer<typeof moviesResponseSchema>
export type Genre = z.infer<typeof genreSchema>
export type GenresResponse = z.infer<typeof genresResponseSchema>
export type MovieDetails = z.infer<typeof movieDetailsSchema>
export type CastMember = z.infer<typeof castMemberSchema>
export type MovieCreditsResponse = z.infer<typeof movieCreditsResponseSchema>

export type MovieCategory = "popular" | "top_rated" | "upcoming" | "now_playing"

export type DiscoverMoviesParams = {
  page?: number
  sort_by?: string
  with_genres?: string
  "vote_average.gte"?: number
  "vote_average.lte"?: number
}

export type MoviesFiltersState = {
  sortBy: string
  minRating: number
  maxRating: number
  genreIds: number[]
}

// export type MovieCategory = "popular" | "top_rated" | "upcoming" | "now_playing"
//
// export type Movie = {
//   adult: boolean // Флаг контента 18+ (для взрослых)
//   backdrop_path: string | null //  баннера/ на главной
//   genre_ids: number[] // Массив числовых ID жанров фильма
//   id: number // для роутинга /movie/:id и избранного
//   original_language: string // язык оригинала (например, "en", "ko", "fr")
//   original_title: string // Оригинальное название фильма без перевода
//   overview: string // Текстовое описание сюжета (синопсис)
//   popularity: number // Индекс текущей популярности фильма по внутреннему алгоритму TMDB
//   poster_path: string | null // постер (обложка) для карточки фильма
//   release_date: string // Дата премьеры в формате "YYYY-MM-DD"
//   title: string // название фильма
//   video: boolean // есть ли у записи привязанный видеоролик
//   vote_average: number // Средний рейтинг фильма от 0 до 10 (используется в RatingBadge)
//   vote_count: number // Общее количество голосов пользователей, на основе которых посчитан рейтинг
// }
//
// export type MoviesResponse = {
//   page: number // номер текущей страницы, которую прислал сервер
//   results: Movie[] // Массив объектов фильмов на текущей странице
//   total_pages: number // Общее количество страниц по этому запросу (нужно для пагинации)
//   total_results: number // Общее количество найденных фильмов в базе TMDB
// }
//
// export type Genre = {
//   id: number
//   name: string // название жанра (например, "Action", "Comedy")
// }
//
// // Детальная информация об одном фильме
// export type MovieDetails = Movie & {
//   runtime: number | null // Продолжительность фильма в минутах (например, 145; null, если ещё не указана)
//   genres: Genre[] // Массив полноценных объектов жанров (в отличие от списка, где только genre_ids)
// }
//
// // Карточка одного актёра из титров фильма
// export type CastMember = {
//   id: number // использую как key в списке
//   name: string // Настоящее имя и фамилия актёра
//   character: string // Роль / имя персонажа в этом фильме
//   profile_path: string | null // портретное фото актёра (null, если фото отсутствует в базе)
// }
//
// // Ответ от эндпоинта /movie/{id}/credits (актёрский состав фильма)
// export type MovieCreditsResponse = {
//   id: number // ID самого фильма, для которого запрошены титры
//   cast: CastMember[] // Массив актёров
// }
//
// export type GenresResponse = {
//   genres: Genre[]
// }
//
// export type DiscoverMoviesParams = {
//   page?: number // Номер запрашиваемой страницы результатов (по умолчанию 1)
//   sort_by?: string // Правило сортировки (например, "popularity.desc", "vote_average.desc", "primary_release_date.desc")
//   with_genres?: string // Список ID жанров через запятую (например, "28,12" — поиск фильмов с жанрами Action и Adventure)
//   "vote_average.gte"?: number // Минимальный порог рейтинга (Greater Than or Equal — «больше или равно», от 0 до 10)
//   "vote_average.lte"?: number // Максимальный порог рейтинга (Less Than or Equal — «меньше или равно», от 0 до 10)
// }
//
// export type MoviesFiltersState = {
//   sortBy: string
//   minRating: number
//   maxRating: number
//   genreIds: number[]
// }
