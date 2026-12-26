import s from "./RatingBadge.module.css"

type RatingBadgeProps = {
  rating: number
  className?: string
}

export const RatingBadge = ({ rating, className }: RatingBadgeProps) => {
  const formattedRating = rating ? rating.toFixed(1) : "0"

  const ratingColorClass = rating >= 7 ? s.high : rating >= 5 ? s.neutral : s.low

  return (
    <span
      className={`${s.ratingBadge} ${ratingColorClass} ${className ?? ""}`}
      aria-label={`Rating: ${formattedRating}`}
    >
      {formattedRating}
    </span>
  )
}
