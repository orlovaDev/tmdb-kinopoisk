import { configureStore } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"
import { baseApi } from "@/app/api/baseApi.ts"
import { appReducer, appSlice } from "@/app/model/appSlice.ts"
import { favoritesReducer, favoritesSlice } from "@/features/favorites/model/favoritesSlice.ts"
import { errorListenerMiddleware } from "@/app/api/rtkQueryErrorLogger.ts"

export const store = configureStore({
  reducer: {
    [appSlice.name]: appReducer,
    [favoritesSlice.name]: favoritesReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(baseApi.middleware, errorListenerMiddleware.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

setupListeners(store.dispatch)
