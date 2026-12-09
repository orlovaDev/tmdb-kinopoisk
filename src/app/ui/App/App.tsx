import { Footer, Header } from "@/common/components"
import { Routing } from "@/common/routing"
import s from "./App.module.css"
import { useAppSelector } from "@/common/hooks"
import { selectThemeMode } from "@/app/model/appSlice.ts"
import { useEffect } from "react"

export const App = () => {
  const themeMode = useAppSelector(selectThemeMode)

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeMode)
    localStorage.setItem("theme", themeMode)
  }, [themeMode])

  return (
    <div className={s.appLayout}>
      <Header />
      <main className={s.main}>
        <Routing />
      </main>
      <Footer />
    </div>
  )
}
