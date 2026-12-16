import s from "./Container.module.css"
import type { ReactNode } from "react"

type ContainerProps = {
  children: ReactNode
  className?: string
}

export const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={s.wrapper}>
      <div className={`${s.container} ${className || ""}`}>{children}</div>
    </div>
  )
}
