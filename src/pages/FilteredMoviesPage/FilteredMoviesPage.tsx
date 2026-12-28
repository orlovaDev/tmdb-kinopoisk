import { type ChangeEvent, useState } from "react"
import s from "./FilteredMoviesPage.module.css"
import { Button, Container } from "@/common/components"
import { SORT_OPTIONS } from "@/common/constants"
import { MoviesGrid } from "@/features/movies/ui"
import { useDiscoverMoviesQuery, useGetGenresQuery } from "@/features/movies/api/moviesApi.ts"

const DEFAULT_SORT = SORT_OPTIONS[0].value
const MIN_RATING = 0
const MAX_RATING = 10

export const FilteredMoviesPage = () => {
  const [sortBy, setSortBy] = useState<string>(DEFAULT_SORT)
  const [minRating, setMinRating] = useState<number>(MIN_RATING)
  const [maxRating, setMaxRating] = useState<number>(MAX_RATING)
  const [selectedGenreIds, setSelectedGenreIds] = useState<number[]>([])

  const { data: genresData } = useGetGenresQuery()
  const genres = genresData?.genres ?? []

  const { data: moviesData, isFetching } = useDiscoverMoviesQuery({
    sort_by: sortBy,
    "vote_average.gte": minRating,
    "vote_average.lte": maxRating,
    ...(selectedGenreIds.length > 0 && { with_genres: selectedGenreIds.join(",") }),
  })

  const handleToggleGenre = (genreId: number) => {
    setSelectedGenreIds(prev => (prev.includes(genreId) ? prev.filter(id => id !== genreId) : [...prev, genreId]))
  }

  const handleMinRatingChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxRating)
    setMinRating(value)
  }

  const handleMaxRatingChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minRating)
    setMaxRating(value)
  }

  const handleResetFilters = () => {
    setSortBy(DEFAULT_SORT)
    setMinRating(MIN_RATING)
    setMaxRating(MAX_RATING)
    setSelectedGenreIds([])
  }

  const leftPercent = (minRating / MAX_RATING) * 100
  const widthPercent = ((maxRating - minRating) / MAX_RATING) * 100

  return (
    <Container>
      <section className={s.page}>
        <div className={s.content}>
          <div className={s.filtersColumn}>
            <aside className={s.filters}>
              <h2 className={s.filtersTitle}>Sort / Filters</h2>
              <div className={s.sortControls}>
                <label className={s.sortLabel}>
                  Sort by
                  <select className={s.sortSelect} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                    {SORT_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className={s.container}>
                <div className={s.header}>
                  <span>Rating</span>
                  <span className={s.values}>
                    {minRating.toFixed(1)} - {maxRating.toFixed(1)}
                  </span>
                </div>
                <div className={s.ranges}>
                  <div className={s.rangeTrack}></div>
                  <div className={s.rangeFill} style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}></div>
                  <input
                    min={MIN_RATING}
                    max={MAX_RATING}
                    step="0.1"
                    className={s.rangeInput}
                    aria-label="Minimum rating"
                    type="range"
                    value={minRating}
                    onChange={handleMinRatingChange}
                  />
                  <input
                    min={MIN_RATING}
                    max={MAX_RATING}
                    step="0.1"
                    className={s.rangeInput}
                    aria-label="Maximum rating"
                    type="range"
                    value={maxRating}
                    onChange={handleMaxRatingChange}
                  />
                </div>
              </div>

              <div className={s.genres}>
                {genres.map(genre => {
                  const isSelected = selectedGenreIds.includes(genre.id)

                  return (
                    <Button
                      key={genre.id}
                      type="button"
                      variant={"primary"}
                      size="small"
                      className={`${s.genreButton} ${isSelected ? s.genreButtonActive : ""}`}
                      aria-pressed={isSelected}
                      onClick={() => handleToggleGenre(genre.id)}
                    >
                      {genre.name}
                    </Button>
                  )
                })}
              </div>

              <div className={s.actions}>
                <Button
                  type="button"
                  size="small"
                  variant="primary"
                  className={s.actionButton}
                  onClick={handleResetFilters}
                >
                  Reset filters
                </Button>
              </div>
            </aside>
          </div>

          <div className={s.moviesColumn}>
            <section className={s.section}>
              {moviesData?.results.length === 0 && !isFetching ? (
                <p>No movies found matching your filters.</p>
              ) : (
                <MoviesGrid movies={moviesData?.results ?? []} />
              )}
            </section>
          </div>
        </div>
      </section>
    </Container>
  )
}
