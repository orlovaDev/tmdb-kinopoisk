import { getCategoryPath, Path } from "@/common/constants"
import { NavLink, useLocation } from "react-router"
import logo from "@/assets/logo.svg"
import s from "./Header.module.css"
import { ThemeToggle } from "@/common/theme"
import { useFavorites } from "@/features/favorites/model/useFavorites"

const navItems = [
  { to: Path.Main, label: "Main" },
  { to: getCategoryPath(), label: "Category movies" },
  { to: Path.FilteredMovies, label: "Filtered movies" },
  { to: Path.Search, label: "Search" },
  { to: Path.Favorites, label: "Favorites" },
]

export const Header = () => {
  const { pathname } = useLocation()
  const { favoriteMovies } = useFavorites()

  return (
    <header className={s.header}>
      <div className={s.container}>
        <NavLink aria-label="Go to TMDB home" to={Path.Main} className={s.logoLink}>
          <img src={logo} alt="logo" className={s.logoLinkImg} />
        </NavLink>
        <nav>
          <ul className={s.list}>
            {navItems.map((item, index) => (
              <li key={item.to} className={s.item}>
                <NavLink
                  to={item.to}
                  end={item.to === Path.Main}
                  className={({ isActive }) => {
                    const isCategoryRoute = item.label === "Category movies" && pathname.startsWith("/movies/")
                    return `${s.link} ${isActive || isCategoryRoute ? s.activeLink : ""}`
                  }}
                >
                  {item.label}
                  {item.to === Path.Favorites && favoriteMovies.length > 0 && (
                    <span className={s.badge}>{favoriteMovies.length}</span>
                  )}
                </NavLink>
                {index < navItems.length - 1 && (
                  <span className={s.separator} aria-hidden="true">
                    |
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
