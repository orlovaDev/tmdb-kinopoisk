import { Path } from "@/common/constants"
import { NavLink } from "react-router"
import logo from "@/assets/logo.svg"
import s from "./Header.module.css"
import { ThemeToggle } from "@/common/theme"
import { getCategoryPath } from "@/common/constants/routerPaths.ts"

const navItems = [
  { to: Path.Main, label: "Main" },
  { to: getCategoryPath(), label: "Category movies" },
  { to: Path.FilteredMovies, label: "Filtered movies" },
  { to: Path.Search, label: "Search" },
  { to: Path.Favorites, label: "Favorites" },
]

export const Header = () => {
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
                  className={({ isActive }) => `${s.link} ${isActive ? s.activeLink : ""}`}
                >
                  {item.label}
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
