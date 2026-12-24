import { Footer, Header, ScrollToTop } from "@/common/components"
import { Routing } from "@/common/routing"
import s from "./App.module.css"
import { useAppSelector } from "@/common/hooks"
import { selectThemeMode } from "@/app/model/appSlice.ts"
import { useEffect } from "react"
import { THEME_STORAGE_KEY } from "@/common/constants"

export const App = () => {
  const themeMode = useAppSelector(selectThemeMode)

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeMode)
    localStorage.setItem(THEME_STORAGE_KEY, themeMode)
  }, [themeMode])

  return (
    <div className={s.appLayout}>
      <ScrollToTop />
      <Header />
      <main className={s.main}>
        <Routing />
      </main>
      <Footer />
    </div>
  )
}
