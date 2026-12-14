import layout from "@/common/styles/layout.module.css"
import s from "./MainPage.module.css"
import { SearchForm } from "@/common/components"
import { useNavigate } from "react-router"
import { useState } from "react"
import { Path } from "@/common/constants"

export const MainPage = () => {
  const [query, setQuery] = useState("")
  const navigate = useNavigate()

  const handleSearch = () => {
    if (!query.trim()) return
    navigate(`${Path.Search}?query=${encodeURIComponent(query.trim())}`)
  }

  return (
    <div className={layout.wrapper}>
      <div className={layout.container}>
        <section className={s.page}>
          <section
            className={s.heroSection}
            // style='background-image: linear-gradient(rgba(4, 21, 45, 0) 0%, rgb(18, 18, 18) 79.17%), url("http://image.tmdb.org/t/p/original/uCWVDfnITA1vemQ3WlPAafg4F5n.jpg");'
          >
            <div className={s.content}>
              <h1 className={s.title}>Welcome</h1>
              <h2 className={s.subtitle}>Browse highlighted titles from TMDB</h2>
              <SearchForm value={query} onChange={setQuery} onSubmit={handleSearch} className={layout.formWrapper} />
            </div>
          </section>
          <div className={s.sections}>
            <section className={s.moviesSection}>
              <div className="header_m831k_7">
                <h2 className="_title_m831k_13">Popular Movies</h2>
                <a className="_viewMoreLink_18lb5_8" href="/movies/popular" data-discover="true">
                  <button type="button" className="_button_l1hyh_1 _variantSecondary_l1hyh_39 _sizeSmall_l1hyh_14">
                    View more
                  </button>
                </a>
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  )
}
