import s from "./Button.module.css"
import type { ComponentPropsWithoutRef, ElementType } from "react"

type ButtonVariant = "primary" | "glass"
type ButtonSize = "medium" | "large" | "small"

type ButtonProps<T extends ElementType = "button"> = {
  as?: T
  variant?: ButtonVariant
  size?: ButtonSize
} & ComponentPropsWithoutRef<T>

export const Button = <T extends ElementType = "button">({
  as,
  variant = "primary",
  size = "medium",
  className,
  ...rest
}: ButtonProps<T>) => {
  const Component = as || "button"
  const classNames = [s.button, s[variant], s[size], className].filter(Boolean).join(" ")

  return <Component className={classNames} {...rest} />
}
