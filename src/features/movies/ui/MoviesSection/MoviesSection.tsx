import { Link } from "react-router"
import s from "./MoviesSection.module.css"
import { Button } from "@/common/components"
import type { ReactNode } from "react"

type MoviesSectionProps = {
  title: string
  viewMoreTo?: string
  gridClassName?: string
  children: ReactNode
}

export const MoviesSection = ({ title, viewMoreTo, gridClassName, children }: MoviesSectionProps) => {
  return (
    <section className={s.moviesSection}>
      <div className={s.sectionHeader}>
        <h2 className={s.sectionTitle}>{title}</h2>
        {viewMoreTo && (
          <Button as={Link} to={viewMoreTo} variant="glass" size="small">
            View more
          </Button>
        )}
      </div>
      <div className={`${s.grid} ${gridClassName || ""}`}>{children}</div>
    </section>
  )
}
