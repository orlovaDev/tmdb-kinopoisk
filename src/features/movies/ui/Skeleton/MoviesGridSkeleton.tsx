import Skeleton from "react-loading-skeleton"
import s from "../MoviesGrid/MoviesGrid.module.css"
import cardStyles from "../MovieCard/MovieCard.module.css"

type MoviesGridSkeletonProps = {
  count?: number
  className?: string
}

export const MoviesGridSkeleton = ({ count = 10, className }: MoviesGridSkeletonProps) => {
  return (
    <div className={`${s.grid} ${className ?? ""}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={cardStyles.card}>
          <div className={cardStyles.posterFrame}>
            <Skeleton height="100%" borderRadius={12} />
          </div>
          <Skeleton height={20} width="80%" />
        </div>
      ))}
    </div>
  )
}
