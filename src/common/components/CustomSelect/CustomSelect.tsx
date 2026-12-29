import { useEffect, useRef, useState } from "react"
import s from "./CustomSelect.module.css"

export type SelectOption = {
  value: string
  label: string
}

type CustomSelectProps = {
  options: readonly SelectOption[]
  value: string
  onChange: (value: string) => void
  className?: string
  ariaLabel?: string
}

export const CustomSelect = ({ options, value, onChange, className, ariaLabel }: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const selectedOption = options.find(opt => opt.value === value) ?? options[0]

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  const handleSelect = (optionValue: string) => {
    onChange(optionValue)
    setIsOpen(false)
  }

  return (
    <div ref={containerRef} className={`${s.selectWrapper} ${className ?? ""}`}>
      <button
        type="button"
        className={`${s.trigger} ${isOpen ? s.triggerOpen : ""}`}
        onClick={() => setIsOpen(prev => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
      >
        <span className={s.selectedText}>{selectedOption?.label}</span>
        <svg
          className={`${s.arrow} ${isOpen ? s.arrowOpen : ""}`}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <ul className={s.dropdown} role="listbox">
          {options.map(option => {
            const isSelected = option.value === value

            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                className={`${s.option} ${isSelected ? s.optionSelected : ""}`}
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
