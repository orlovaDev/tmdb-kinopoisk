import { Path } from "@/common/constants"
import { NavLink } from "react-router"
import s from "./Header.module.css"

const navItems = [
  { to: Path.Main, label: "Main" },
  { to: "/movies/popular", label: "Category movies" },
  { to: Path.FilteredMovies, label: "Filtered movies" },
  { to: Path.Search, label: "Search" },
  { to: Path.Favorites, label: "Favorites" },
]

export const Header = () => {
  return (
    <header className={s.container}>
      <nav>
        <ul className={s.list}>
          {navItems.map(item => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === Path.Main}
                className={({ isActive }) => `${s.link} ${isActive ? s.activeLink : ""}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
