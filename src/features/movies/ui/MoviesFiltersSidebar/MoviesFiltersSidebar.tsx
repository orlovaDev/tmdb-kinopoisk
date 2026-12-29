import type { ChangeEvent } from "react"
import { Button, CustomSelect } from "@/common/components"
import { SORT_OPTIONS } from "@/common/constants"
import type { Genre, MoviesFiltersState } from "@/features/movies/api/moviesApi.types"
import s from "./MoviesFiltersSidebar.module.css"
import Skeleton from "react-loading-skeleton"

type MoviesFiltersSidebarProps = {
  filters: MoviesFiltersState
  genres: Genre[]
  onFiltersChange: (patch: Partial<MoviesFiltersState>) => void
  onReset: () => void
  isGenresLoading?: boolean
}

const MIN_RATING = 0
const MAX_RATING = 10

export const MoviesFiltersSidebar = ({
  filters,
  genres,
  onFiltersChange,
  onReset,
  isGenresLoading,
}: MoviesFiltersSidebarProps) => {
  const { sortBy, minRating, maxRating, genreIds } = filters

  const handleMinChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxRating)
    onFiltersChange({ minRating: value })
  }

  const handleMaxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minRating)
    onFiltersChange({ maxRating: value })
  }

  const handleToggleGenre = (genreId: number) => {
    const updatedGenres = genreIds.includes(genreId) ? genreIds.filter(id => id !== genreId) : [...genreIds, genreId]

    onFiltersChange({ genreIds: updatedGenres })
  }

  const leftPercent = (minRating / MAX_RATING) * 100
  const widthPercent = ((maxRating - minRating) / MAX_RATING) * 100

  return (
    <aside className={s.filters} aria-label="Movie filters">
      <h2 className={s.filtersTitle}>Sort / Filters</h2>

      <div className={s.sortControls}>
        <div className={s.sortLabel}>
          <span>Sort by</span>
          <CustomSelect
            options={SORT_OPTIONS}
            value={sortBy}
            onChange={value => onFiltersChange({ sortBy: value })}
            ariaLabel="Sort movies by"
          />
        </div>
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
            onChange={handleMinChange}
          />
          <input
            min={MIN_RATING}
            max={MAX_RATING}
            step="0.1"
            className={s.rangeInput}
            aria-label="Maximum rating"
            type="range"
            value={maxRating}
            onChange={handleMaxChange}
          />
        </div>
      </div>

      <div className={s.genres}>
        {isGenresLoading
          ? Array.from({ length: 19 }).map((_, index) => (
              <Skeleton key={index} width={70 + (index % 3) * 18} height={32} borderRadius={9999} />
            ))
          : genres.map(genre => {
              const isSelected = genreIds.includes(genre.id)

              return (
                <Button
                  key={genre.id}
                  type="button"
                  variant="primary"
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
        <Button type="button" size="small" variant="primary" className={s.actionButton} onClick={onReset}>
          Reset filters
        </Button>
      </div>
    </aside>
  )
}
