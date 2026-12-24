import { useFavorites } from "@/features/favorites/model/useFavorites"
import { useMovieCategorySections } from "@/features/movies/model/useMovieCategorySections"
import { MovieCard, MoviesSection } from "@/features/movies/ui"
import s from "./MoviesCategoriesSection.module.css"

export const MoviesCategoriesSection = () => {
  const { sections } = useMovieCategorySections()
  const { isFavorite, toggleFavorite } = useFavorites()

  return (
    <div className={s.sections}>
      {sections.map(({ category, label, to, data }) => (
        <MoviesSection key={category} title={label} viewMoreTo={to}>
          {data?.results.slice(0, 6).map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={isFavorite(movie.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </MoviesSection>
      ))}
    </div>
  )
}
