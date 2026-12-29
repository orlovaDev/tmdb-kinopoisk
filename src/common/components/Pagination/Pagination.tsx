import s from "./Pagination.module.css"

type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const MAX_TMDB_PAGES = 500

const getPageNumbers = (current: number, total: number): (number | "...")[] => {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  const pages: (number | "...")[] = [1]

  if (start > 2) pages.push("...")

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (end < total - 1) pages.push("...")
  pages.push(total)

  return pages
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const safeTotalPages = Math.min(totalPages, MAX_TMDB_PAGES)

  if (safeTotalPages <= 1) return null

  const pages = getPageNumbers(currentPage, safeTotalPages)

  const handlePageClick = (page: number) => {
    if (page === currentPage) return
    onPageChange(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <nav className={s.pagination} aria-label="Pagination">
      {pages.map((item, index) => {
        if (item === "...") {
          return (
            <span key={`dots-${index}`} className={s.dots}>
              ...
            </span>
          )
        }

        const isActive = item === currentPage

        return (
          <button
            key={item}
            type="button"
            className={`${s.pageButton} ${isActive ? s.active : ""}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => handlePageClick(item)}
          >
            {item}
          </button>
        )
      })}
    </nav>
  )
}
