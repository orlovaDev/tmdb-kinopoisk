import { useState } from "react"
import { Container, Pagination } from "@/common/components"
import { SORT_OPTIONS } from "@/common/constants"
import { useDebounce } from "@/common/hooks"
import { useDiscoverMoviesQuery, useGetGenresQuery } from "@/features/movies/api/moviesApi"
import type { MoviesFiltersState } from "@/features/movies/api/moviesApi.types"
import { MoviesFiltersSidebar, MoviesGrid, MoviesGridSkeleton } from "@/features/movies/ui"
import s from "./FilteredMoviesPage.module.css"

const INITIAL_FILTERS: MoviesFiltersState = {
  sortBy: SORT_OPTIONS[0].value,
  minRating: 0,
  maxRating: 10,
  genreIds: [],
}

export const FilteredMoviesPage = () => {
  const [filters, setFilters] = useState<MoviesFiltersState>(INITIAL_FILTERS)
  const [page, setPage] = useState(1)

  const debouncedMinRating = useDebounce(filters.minRating, 200)
  const debouncedMaxRating = useDebounce(filters.maxRating, 200)

  const { data: genresData, isLoading: isGenresLoading } = useGetGenresQuery()
  const genres = genresData?.genres ?? []

  const { data: moviesData, isFetching } = useDiscoverMoviesQuery({
    page,
    sort_by: filters.sortBy,
    "vote_average.gte": debouncedMinRating,
    "vote_average.lte": debouncedMaxRating,
    ...(filters.genreIds.length > 0 && { with_genres: filters.genreIds.join(",") }),
  })

  const handleFiltersChange = (patch: Partial<MoviesFiltersState>) => {
    setFilters(prev => ({ ...prev, ...patch }))
    setPage(1)
  }

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS)
    setPage(1)
  }

  return (
    <Container>
      <section className={s.page}>
        <div className={s.content}>
          <div className={s.filtersColumn}>
            <MoviesFiltersSidebar
              filters={filters}
              genres={genres}
              isGenresLoading={isGenresLoading}
              onFiltersChange={handleFiltersChange}
              onReset={handleResetFilters}
            />
          </div>

          <div className={s.moviesColumn}>
            <section className={s.section}>
              {isFetching ? (
                <MoviesGridSkeleton count={20} />
              ) : moviesData?.results.length === 0 ? (
                <p>No movies found matching your filters.</p>
              ) : (
                <>
                  <MoviesGrid movies={moviesData?.results ?? []} />
                  <Pagination currentPage={page} totalPages={moviesData?.total_pages ?? 0} onPageChange={setPage} />
                </>
              )}
            </section>
          </div>
        </div>
      </section>
    </Container>
  )
}
