import { useEffect } from "react"
import { SkeletonTheme } from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css"
import { selectThemeMode } from "@/app/model/appSlice.ts"
import { Footer, Header, LinearProgress, ScrollToTop } from "@/common/components"
import { THEME_STORAGE_KEY } from "@/common/constants"
import { useAppSelector, useGlobalLoading } from "@/common/hooks"
import { Routing } from "@/common/routing"
import s from "./App.module.css"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

export const App = () => {
  const themeMode = useAppSelector(selectThemeMode)
  const isLoading = useGlobalLoading()

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeMode)
    localStorage.setItem(THEME_STORAGE_KEY, themeMode)
  }, [themeMode])

  return (
    <SkeletonTheme baseColor="var(--color-surface)" highlightColor="var(--color-surface-hover)">
      <div className={s.appLayout}>
        {isLoading && <LinearProgress />}
        <ToastContainer position="top-right" autoClose={4000} theme={themeMode} />
        <ScrollToTop />
        <Header />
        <main className={s.main}>
          <Routing />
        </main>
        <Footer />
      </div>
    </SkeletonTheme>
  )
}
