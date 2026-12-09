import { Footer, Header } from "@/common/components"
import { Routing } from "@/common/routing"
import s from "./App.module.css"

export const App = () => {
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
