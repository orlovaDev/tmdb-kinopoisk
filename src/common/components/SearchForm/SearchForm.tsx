import { Button } from "@/common/components"
import s from "./SearchForm.module.css"
import type { ChangeEvent, SubmitEvent } from "react"

type SearchFormProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  placeholder?: string
  className?: string
}

export const SearchForm = ({
  value,
  onChange,
  onSubmit,
  placeholder = "Search for a movie",
  className,
}: SearchFormProps) => {
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit()
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.currentTarget.value)
  }

  return (
    <form className={`${s.form} ${className || ""}`} onSubmit={handleSubmit}>
      <input className={s.input} type="search" value={value} placeholder={placeholder} onChange={handleChange} />
      <Button type="submit" variant="primary" size="medium" disabled={!value.trim()}>
        Search
      </Button>
    </form>
  )
}
