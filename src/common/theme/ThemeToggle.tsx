import s from "./ThemeToggle.module.css"
import { changeThemeModeAC, selectThemeMode } from "@/app/model/appSlice"
import { useAppDispatch, useAppSelector } from "@/common/hooks"

export const ThemeToggle = () => {
  const themeMode = useAppSelector(selectThemeMode)
  const dispatch = useAppDispatch()
  const isDark = themeMode === "dark"

  const changeMode = () => {
    dispatch(changeThemeModeAC({ themeMode: isDark ? "light" : "dark" }))
  }

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      data-theme={themeMode}
      className={s.themeBtn}
      onClick={changeMode}
    >
      {/* Иконка солнца */}
      <svg
        className={`${s.icon} ${isDark ? s.iconVisible : s.iconHidden}`}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>

      {/* Иконка луны со звёздочкой */}
      <svg
        className={`${s.icon} ${!isDark ? s.iconVisible : s.iconHidden}`}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        <path d="M19 3v4M21 5h-4" />
      </svg>
    </button>
  )
}
