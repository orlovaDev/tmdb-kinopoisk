import { useParams, useSearchParams } from "react-router"
import { Container, Pagination } from "@/common/components"
import { useGetMoviesByCategoryQuery } from "@/features/movies/api/moviesApi"
import { MOVIE_CATEGORIES } from "@/features/movies/model/movieCategories"
import { MoviesGrid, MoviesGridSkeleton } from "@/features/movies/ui"
import { CategorySwitch } from "./CategorySwitch/CategorySwitch"
import s from "./CategoryMoviesPage.module.css"

export const CategoryMoviesPage = () => {
  const { category } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  const page = Number(searchParams.get("page")) || 1

  const currentItem = MOVIE_CATEGORIES.find(item => item.category === category) ?? MOVIE_CATEGORIES[0]
  const activeCategory = currentItem.category

  const { data, isFetching } = useGetMoviesByCategoryQuery({ category: activeCategory, page })

  const handlePageChange = (newPage: number) => {
    setSearchParams({ page: String(newPage) })
  }

  return (
    <Container>
      <section className={s.page}>
        <CategorySwitch items={MOVIE_CATEGORIES} activeCategory={activeCategory} />
        <h1 className={s.title}>{currentItem.label}</h1>

        {isFetching ? <MoviesGridSkeleton count={20} /> : <MoviesGrid movies={data?.results ?? []} />}

        <Pagination currentPage={page} totalPages={data?.total_pages ?? 0} onPageChange={handlePageChange} />
      </section>
    </Container>
  )
}
