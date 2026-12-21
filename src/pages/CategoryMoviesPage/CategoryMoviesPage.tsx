import { Button, Container } from "@/common/components"
import s from "./CategoryMoviesPage.module.css"

export const CategoryMoviesPage = () => {
  return (
    <Container>
      <section className={s.page}>
        <div className={s.content}>
          <div className={s.categorySwitchContainer}>
            <div className={s.categoryButtons}>
              <Button variant="primary">Popular Movies</Button>
              <Button variant="primary">Top Rated Movies</Button>
              <Button variant="primary">Upcoming Movies</Button>
              <Button variant="primary">Now Playing Movies</Button>
            </div>
          </div>
        </div>
      </section>
    </Container>
  )
}
