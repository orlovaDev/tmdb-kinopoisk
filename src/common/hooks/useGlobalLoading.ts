import type { RootState } from "@/app/model/store.ts"
import { useAppSelector } from "@/common/hooks"

export const useGlobalLoading = () => {
  return useAppSelector((state: RootState) => {
    const queries = Object.values(state.baseApi.queries || {})
    const mutations = Object.values(state.baseApi.mutations || {})

    const hasActiveQueries = queries.some(query => query?.status === "pending")
    const hasActiveMutations = mutations.some(mutation => mutation?.status === "pending")

    return hasActiveQueries || hasActiveMutations
  })
}
