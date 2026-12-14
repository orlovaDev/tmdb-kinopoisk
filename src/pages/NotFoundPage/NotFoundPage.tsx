import { Link } from "react-router"
import { Path } from "@/common/constants"
import notFoundImg from "@/assets/404.svg"
import layout from "@/common/styles/layout.module.css"
import s from "./NotFoundPage.module.css"
import { Button } from "@/common/components"

export const NotFoundPage = () => {
  return (
    <div className={layout.wrapper}>
      <div className={layout.container}>
        <section className={s.page}>
          <div className={s.imageWrapper} aria-hidden="true">
            <img src={notFoundImg} alt="" className={s.image} />
          </div>
          <h1 className={s.title}>404</h1>
          <p className={s.subtitle}>Page not found. We can’t find what you’re looking for</p>
          <div className={s.actions}>
            <Button as={Link} to={Path.Main} variant="glass">
              To main page
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
6
