import layout from "@/common/styles/layout.module.css"
import s from "./FavoritesPage.module.css"

export const FavoritesPage = () => {
  return (
    <div className={layout.wrapper}>
      <div className={layout.container}>
        <section className={s.page}>
          <h1 className={s.title}>Favorites</h1>
          <p className={s.message}>Add movies to favorites to see them on this page.</p>
        </section>
      </div>
    </div>
  )
}
