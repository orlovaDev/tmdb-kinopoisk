import { Container, Pagination, SearchForm } from "@/common/components"
import { MoviesGrid, MoviesGridSkeleton } from "@/features/movies/ui"
import { useMovieSearch } from "@/pages/SearchPage/useMovieSearch.ts"
import s from "./SearchPage.module.css"

export const SearchPage = () => {
  const {
    handleInputChange,
    inputValue,
    handleSearch,
    queryParam,
    isFetching,
    movies,
    page,
    totalPages,
    handlePageChange,
  } = useMovieSearch()

  return (
    <Container>
      <section className={s.page}>
        <h1 className={s.title}>Search Results</h1>

        <SearchForm value={inputValue} onChange={handleInputChange} onSubmit={handleSearch} className={s.formWrapper} />

        {!queryParam ? (
          <p className={s.emptyMessage}>Enter a movie title to start searching.</p>
        ) : (
          <div className={s.results}>
            <h2 className={s.resultsTitle}>Results for "{queryParam}"</h2>

            {isFetching ? (
              <MoviesGridSkeleton count={10} />
            ) : movies.length === 0 ? (
              <p className={s.emptyMessage}>No matches found for "{queryParam}".</p>
            ) : (
              <>
                <MoviesGrid movies={movies} />
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
              </>
            )}
          </div>
        )}
      </section>
    </Container>
  )
}
