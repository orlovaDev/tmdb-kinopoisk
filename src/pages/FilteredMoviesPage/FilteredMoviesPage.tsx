import s from "./FilteredMoviesPage.module.css"
import { Container } from "@/common/components"

export const FilteredMoviesPage = () => {
  return (
    <Container>
      <section className={s.page}>
        <h1>Filtered movies</h1>
      </section>
    </Container>
  )
}
