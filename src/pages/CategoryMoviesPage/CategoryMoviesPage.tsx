import { Button, Container } from "@/common/components"
import s from "./CategoryMoviesPage.module.css"
import { MovieCard } from "@/features/movies/ui"
import { NavLink, useParams } from "react-router"
import type { MovieCategory } from "@/features/movies/api/moviesApi.types.ts"
import { getCategoryPath } from "@/common/constants"
import { useGetMoviesByCategoryQuery } from "@/features/movies/api/moviesApi.ts"

const navCategoriesMovies: { category: MovieCategory; to: string; label: string }[] = [
  { category: "popular", to: getCategoryPath("popular"), label: "Popular Movies" },
  { category: "top_rated", to: getCategoryPath("top_rated"), label: "Top Rated Movies" },
  { category: "upcoming", to: getCategoryPath("upcoming"), label: "Upcoming Movies" },
  { category: "now_playing", to: getCategoryPath("now_playing"), label: "Now Playing Movies" },
]

export const CategoryMoviesPage = () => {
  const { category } = useParams<{ category: MovieCategory }>()

  const currentItem = navCategoriesMovies.find(item => item.category === category) ?? navCategoriesMovies[0]

  const activeCategory = currentItem.category

  const { data } = useGetMoviesByCategoryQuery({ category: activeCategory })

  return (
    <Container>
      <section className={s.page}>
        <div className={s.content}>
          <div className={s.categorySwitchContainer}>
            <div className={s.categoryButtons} aria-label="Movie categories">
              {navCategoriesMovies.map(item => {
                const isActive = category === item.category
                return (
                  <Button
                    key={item.to}
                    as={NavLink}
                    to={item.to}
                    variant="primary"
                    size="small"
                    className={isActive ? s.activeButton : undefined}
                  >
                    {item.label}
                  </Button>
                )
              })}
            </div>
          </div>
          <h1 className={s.title}>{currentItem?.label}</h1>

          <div className={s.grid}>
            {data?.results.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>
    </Container>
  )
}
