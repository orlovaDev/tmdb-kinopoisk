import { useState } from "react"

export type Theme = "light" | "dark"
const STORAGE_KEY = "theme"

const getTheme = (): Theme => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === "light" || saved === "dark") return saved
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const initial = getTheme()
    document.documentElement.setAttribute("data-theme", initial)
    return initial
  })

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === "dark" ? "light" : "dark"
      document.documentElement.setAttribute("data-theme", next)
      localStorage.setItem(STORAGE_KEY, next)
      return next
    })
  }

  return { isDark: theme === "dark", toggleTheme }
}
