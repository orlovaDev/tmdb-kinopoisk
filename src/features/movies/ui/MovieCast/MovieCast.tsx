import s from "./MovieCast.module.css"
import type { CastMember } from "@/features/movies/api/moviesApi.types.ts"
import fallbackPoster from "@/assets/no-poster.svg"

const AVATAR_BASE_URL = `${import.meta.env.VITE_IMAGE_BASE_URL}/w185`

type MovieCastProps = {
  cast: CastMember[]
}

export const MovieCast = ({ cast }: MovieCastProps) => {
  if (cast.length === 0) return null

  return (
    <section className={s.castSection}>
      <div className={s.castHeader}>
        <h2 className={s.castTitle}>Cast</h2>
      </div>
      <div className={s.grid}>
        {cast.map(actor => (
          <article key={actor.id} className={s.card}>
            <div className={s.avatarFrame}>
              <img
                className={s.avatar}
                alt={`${actor.name} portrait`}
                loading="lazy"
                src={actor.profile_path ? `${AVATAR_BASE_URL}${actor.profile_path}` : fallbackPoster}
              />
            </div>
            <div className={s.info}>
              <p className={s.name}>{actor.name}</p>
              <p className={s.character}>{actor.character}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
