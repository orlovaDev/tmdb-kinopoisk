import s from "./LinearProgress.module.css"

export const LinearProgress = () => {
  return (
    <div className={s.progressTrack} role="progressbar" aria-label="Loading">
      <div className={s.progressBar} />
    </div>
  )
}
