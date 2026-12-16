import s from "./MainPage.module.css"
import { Container } from "@/common/components"
import { WelcomeBanner } from "@/pages/MainPage/WelcomeBanner/WelcomeBanner.tsx"
import { MoviesCategoriesSection } from "@/features/movies/ui"

export const MainPage = () => {
  return (
    <Container>
      <section className={s.page}>
        <WelcomeBanner />
        <MoviesCategoriesSection />
      </section>
    </Container>
  )
}
