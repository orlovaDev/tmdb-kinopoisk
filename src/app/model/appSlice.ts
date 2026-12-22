import { createSlice } from "@reduxjs/toolkit"
import { THEME_STORAGE_KEY } from "@/common/constants"

export type ThemeMode = "dark" | "light"

const getInitialTheme = (): ThemeMode => {
  const saved = localStorage.getItem(THEME_STORAGE_KEY)
  return saved === "light" || saved === "dark" ? saved : "dark"
}

export const appSlice = createSlice({
  name: "app",
  initialState: {
    themeMode: getInitialTheme(),
  },
  selectors: {
    selectThemeMode: state => state.themeMode,
  },
  reducers: create => ({
    changeThemeModeAC: create.reducer<{ themeMode: ThemeMode }>((state, action) => {
      state.themeMode = action.payload.themeMode
    }),
  }),
})

export const { selectThemeMode } = appSlice.selectors
export const { changeThemeModeAC } = appSlice.actions
export const appReducer = appSlice.reducer
