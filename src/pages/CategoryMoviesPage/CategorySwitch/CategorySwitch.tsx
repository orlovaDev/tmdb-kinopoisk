import { Button } from "@/common/components"
import { NavLink } from "react-router"
import s from "./CategorySwitch.module.css"
import type { MovieCategory } from "@/features/movies/api/moviesApi.types.ts"

export type CategoryNavItem = {
  category: MovieCategory
  to: string
  label: string
}

type CategorySwitchProps = {
  items: CategoryNavItem[]
  activeCategory: MovieCategory
}

export const CategorySwitch = ({ activeCategory, items }: CategorySwitchProps) => {
  return (
    <div className={s.categorySwitchContainer}>
      <div className={s.categoryButtons} aria-label="Movie categories">
        {items.map(item => {
          const isActive = activeCategory === item.category
          return (
            <Button
              key={item.to}
              as={NavLink}
              to={item.to}
              variant={"primary"}
              size="small"
              aria-current={isActive ? "page" : undefined}
              className={`${s.categoryButton} ${isActive ? s.activeButton : ""}`}
            >
              {item.label}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
