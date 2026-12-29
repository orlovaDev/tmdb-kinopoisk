import Skeleton from "react-loading-skeleton"
import { useFavorites } from "@/features/favorites/model/useFavorites"
import { useMovieCategorySections } from "@/features/movies/model/useMovieCategorySections"
import { MovieCard, MoviesSection } from "@/features/movies/ui"
import cardStyles from "../MovieCard/MovieCard.module.css"
import s from "./MoviesCategoriesSection.module.css"

export const MoviesCategoriesSection = () => {
  const { sections } = useMovieCategorySections()
  const { isFavorite, toggleFavorite } = useFavorites()

  return (
    <div className={s.sections}>
      {sections.map(({ category, label, to, data }) => (
        <MoviesSection key={category} title={label} viewMoreTo={to}>
          {!data
            ? Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className={cardStyles.card}>
                  <div className={cardStyles.posterFrame}>
                    <Skeleton height="100%" borderRadius={12} />
                  </div>
                  <Skeleton height={20} width="80%" />
                </div>
              ))
            : data.results
                .slice(0, 6)
                .map(movie => (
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
