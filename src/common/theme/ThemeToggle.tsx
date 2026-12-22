import s from "./ThemeToggle.module.css"
import { changeThemeModeAC, selectThemeMode } from "@/app/model/appSlice"
import { useAppDispatch, useAppSelector } from "@/common/hooks"
import { MoonIcon, SunIcon } from "@/assets/icons"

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
      <SunIcon className={`${s.icon} ${isDark ? s.iconVisible : s.iconHidden}`} />
      <MoonIcon className={`${s.icon} ${!isDark ? s.iconVisible : s.iconHidden}`} />
    </button>
  )
}
