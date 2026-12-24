import { Container } from "@/common/components"
import s from "./CategoryMoviesPage.module.css"
import { useParams } from "react-router"
import { useGetMoviesByCategoryQuery } from "@/features/movies/api/moviesApi.ts"
import { MoviesGrid } from "@/features/movies/ui/MoviesGrid/MoviesGrid.tsx"
import { CategorySwitch } from "@/pages/CategoryMoviesPage/CategorySwitch/CategorySwitch.tsx"
import { MOVIE_CATEGORIES } from "@/features/movies/model/movieCategories"

export const CategoryMoviesPage = () => {
  const { category } = useParams()

  const currentItem = MOVIE_CATEGORIES.find(item => item.category === category) ?? MOVIE_CATEGORIES[0]
  const activeCategory = currentItem.category

  const { data } = useGetMoviesByCategoryQuery({ category: activeCategory })

  return (
    <Container>
      <section className={s.page}>
        <div className={s.content}>
          <CategorySwitch items={MOVIE_CATEGORIES} activeCategory={activeCategory} />
          <h1 className={s.title}>{currentItem.label}</h1>
          <MoviesGrid movies={data?.results ?? []} />
        </div>
      </section>
    </Container>
  )
}
