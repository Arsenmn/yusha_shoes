import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, FolderTree } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buildCategoryTree } from '@/lib/category-tree'
import type { Category } from '@/types/api'

type CategoryTreeSelectProps = {
  categories: Category[]
  selectedId: number | null
  onSelect: (categoryId: number | null) => void
  allowClear?: boolean
  clearLabel?: string
  disabled?: boolean
  excludedIds?: number[]
  tone?: 'catalog' | 'admin'
  className?: string
}

function CategoryTreeSelect({
  categories,
  selectedId,
  onSelect,
  allowClear = false,
  clearLabel = 'All categories',
  disabled = false,
  excludedIds = [],
  tone = 'catalog',
  className,
}: CategoryTreeSelectProps) {
  const tree = useMemo(() => buildCategoryTree(categories), [categories])
  const categoryMap = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories],
  )
  const [expandedIds, setExpandedIds] = useState<number[]>([])

  useEffect(() => {
    const nextExpandedIds = new Set<number>()
    const walk = (categoryId: number | null) => {
      if (categoryId === null) {
        return
      }

      const category = categoryMap.get(categoryId)
      if (!category?.parentId) {
        return
      }

      nextExpandedIds.add(category.parentId)
      walk(category.parentId)
    }

    walk(selectedId)
    tree.forEach((node) => nextExpandedIds.add(node.id))
    setExpandedIds((currentIds) =>
      Array.from(new Set([...currentIds, ...nextExpandedIds])),
    )
  }, [categoryMap, selectedId, tree])

  const surfaceClass =
    tone === 'catalog'
      ? 'border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] text-[rgba(40,40,37,0.72)] hover:border-[rgba(143,110,22,0.2)] hover:bg-[#f7edd7] hover:text-[#171410]'
      : 'border-[rgba(143,110,22,0.1)] bg-[#fffdf6] text-[#81662a] hover:border-[rgba(143,110,22,0.18)] hover:bg-[#fff6df] hover:text-[#513b08]'
  const activeClass =
    tone === 'catalog'
      ? 'border-[rgba(143,110,22,0.18)] bg-[#f3e6cc] text-[#171410]'
      : 'border-[rgba(143,110,22,0.16)] bg-[rgba(255,227,126,0.24)] text-[#513b08]'

  function toggleExpanded(categoryId: number) {
    setExpandedIds((currentIds) =>
      currentIds.includes(categoryId)
        ? currentIds.filter((id) => id !== categoryId)
        : [...currentIds, categoryId],
    )
  }

  function renderNodes(nodes: ReturnType<typeof buildCategoryTree>, level = 0) {
    return nodes.map((node) => {
      const hasChildren = node.children.length > 0
      const isExpanded = expandedIds.includes(node.id)
      const isSelected = selectedId === node.id
      const isExcluded = excludedIds.includes(node.id)

      return (
        <div className="grid gap-1" key={node.id}>
          <div
            className="flex items-center gap-2"
            style={{ paddingLeft: `${level * 16}px` }}
          >
            {hasChildren ? (
              <button
                aria-label={isExpanded ? 'Collapse category' : 'Expand category'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#b8923e] transition-colors hover:bg-black/5"
                disabled={disabled}
                onClick={() => toggleExpanded(node.id)}
                type="button"
              >
                <ChevronDown
                  className={cn('h-4 w-4 transition-transform', !isExpanded && '-rotate-90')}
                />
              </button>
            ) : (
              <span className="inline-flex h-8 w-8 items-center justify-center text-[#b8923e]">
                <FolderTree className="h-4 w-4" />
              </span>
            )}

            <button
              className={cn(
                'flex-1 border px-3 py-2 text-left text-sm transition-colors',
                isSelected ? activeClass : surfaceClass,
                isExcluded && 'cursor-not-allowed opacity-45',
              )}
              disabled={disabled || isExcluded}
              onClick={() => onSelect(node.id)}
              type="button"
            >
              <span className="block font-medium">{node.name}</span>
              {hasChildren ? (
                <span className="mt-1 block text-[0.72rem] uppercase tracking-[0.16em] text-[#b8923e]">
                  {node.children.length} subcategories
                </span>
              ) : null}
            </button>
          </div>

          {hasChildren && isExpanded ? renderNodes(node.children, level + 1) : null}
        </div>
      )
    })
  }

  return (
    <div className={cn('grid gap-2', className)}>
      {allowClear ? (
        <button
          className={cn(
            'border px-3 py-2 text-left text-sm transition-colors',
            selectedId === null ? activeClass : surfaceClass,
          )}
          disabled={disabled}
          onClick={() => onSelect(null)}
          type="button"
        >
          {clearLabel}
        </button>
      ) : null}

      {tree.length ? (
        renderNodes(tree)
      ) : (
        <p
          className={cn(
            'border px-3 py-3 text-sm',
            tone === 'catalog'
              ? 'border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] text-[rgba(40,40,37,0.62)]'
              : 'border-[rgba(143,110,22,0.1)] bg-white/82 text-[#81662a]',
          )}
        >
          No categories yet.
        </p>
      )}
    </div>
  )
}

export default CategoryTreeSelect
