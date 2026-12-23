import s from "./FavoritesPage.module.css"
import { Container } from "@/common/components"

export const FavoritesPage = () => {
  return (
    <Container>
      <section className={s.page}>
        <h1 className={s.title}>Favorites Movies</h1>
        <p className={s.message}>Add movies to favorites to see them on this page.</p>
      </section>
    </Container>
  )
}
