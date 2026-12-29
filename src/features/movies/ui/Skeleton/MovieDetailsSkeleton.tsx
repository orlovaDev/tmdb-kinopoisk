import Skeleton from "react-loading-skeleton"
import { Container } from "@/common/components"
import pageStyles from "@/pages/MovieDetailsPage/MovieDetailsPage.module.css"
import infoStyles from "../MovieDetailsInfo/MovieDetailsInfo.module.css"
import castStyles from "../MovieCast/MovieCast.module.css"
import { MoviesGridSkeleton } from "@/features/movies/ui"

export const MovieDetailsSkeleton = () => {
  return (
    <Container>
      <section className={pageStyles.section}>
        {/* Верхний блок с постером и описанием */}
        <div className={infoStyles.content}>
          <div className={infoStyles.wrapper}>
            <Skeleton height={450} borderRadius={16} />
          </div>
          <div className={infoStyles.details}>
            <Skeleton height={40} width="65%" />
            <Skeleton height={24} width="40%" style={{ marginTop: 12 }} />
            <Skeleton count={4} style={{ marginTop: 16 }} />
            <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
              <Skeleton width={90} height={32} borderRadius={999} />
              <Skeleton width={110} height={32} borderRadius={999} />
              <Skeleton width={85} height={32} borderRadius={999} />
            </div>
          </div>
        </div>

        {/* Блок актёров (Cast) */}
        <section className={castStyles.castSection}>
          <Skeleton width={120} height={28} style={{ marginBottom: 16 }} />
          <div className={castStyles.grid}>
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className={castStyles.card}>
                <Skeleton height={220} borderRadius={12} />
                <Skeleton width="80%" height={16} style={{ marginTop: 8 }} />
                <Skeleton width="60%" height={14} style={{ marginTop: 4 }} />
              </div>
            ))}
          </div>
        </section>

        {/* Блок похожих фильмов */}
        <section>
          <Skeleton width={180} height={28} style={{ marginBottom: 16 }} />
          <MoviesGridSkeleton count={6} />
        </section>
      </section>
    </Container>
  )
}
