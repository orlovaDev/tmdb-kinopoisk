import { useTheme } from "@/common/theme/index.ts"
import s from "./ThemeToggle.module.css"

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      data-theme={isDark ? "dark" : "light"}
      className={s.themeBtn}
      onClick={toggleTheme}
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
