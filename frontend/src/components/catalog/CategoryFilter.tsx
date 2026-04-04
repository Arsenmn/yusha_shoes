import type { Category } from '../../types/api'
import { cn } from '../../lib/utils'

type CategoryFilterProps = {
  categories: Category[]
  selectedCategoryId: number | null
  onSelect: (categoryId: number | null) => void
  disabled?: boolean
}

function CategoryFilter({
  categories,
  selectedCategoryId,
  onSelect,
  disabled = false,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3" aria-label="Category filter">
      <button
        className={cn(
          'cursor-pointer rounded-full border border-[rgba(143,110,22,0.14)] bg-[#fffdf5] px-4 py-3 text-[#513b08] disabled:cursor-wait disabled:opacity-70',
          selectedCategoryId === null &&
            'bg-[linear-gradient(180deg,#ffe57f_0%,#ffd24c_100%)]',
        )}
        onClick={() => onSelect(null)}
        type="button"
        disabled={disabled}
      >
        All products
      </button>
      {categories.map((category) => (
        <button
          className={cn(
            'cursor-pointer rounded-full border border-[rgba(143,110,22,0.14)] bg-[#fffdf5] px-4 py-3 text-[#513b08] disabled:cursor-wait disabled:opacity-70',
            selectedCategoryId === category.id &&
              'bg-[linear-gradient(180deg,#ffe57f_0%,#ffd24c_100%)]',
          )}
          key={category.id}
          onClick={() => onSelect(category.id)}
          type="button"
          disabled={disabled}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
