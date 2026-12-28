export const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Popularity ↓" },
  { value: "popularity.asc", label: "Popularity ↑" },
  { value: "vote_average.desc", label: "Rating ↓" },
  { value: "vote_average.asc", label: "Rating ↑" },
  { value: "primary_release_date.desc", label: "Release Date ↓" },
  { value: "primary_release_date.asc", label: "Release Date ↑" },
  { value: "original_title.desc", label: "Title Z-A" },
  { value: "original_title.asc", label: "Title A-Z" },
] as const

export type SortOptionValue = (typeof SORT_OPTIONS)[number]["value"]
