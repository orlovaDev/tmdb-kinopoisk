import s from "./FavoritesPage.module.css"
import { Container } from "@/common/components"
import { MoviesGrid } from "@/features/movies/ui"
import { useFavorites } from "@/features/favorites/model/useFavorites.ts"

export const FavoritesPage = () => {
  const { favoriteMovies } = useFavorites()

  return (
    <Container>
      <section className={s.page}>
        <h1 className={s.title}>Favorites Movies</h1>

        {favoriteMovies.length === 0 ? (
          <p className={s.message}>Add movies to favorites to see them on this page.</p>
        ) : (
          <MoviesGrid movies={favoriteMovies} />
        )}
      </section>
    </Container>
  )
}
