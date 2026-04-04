import { useEffect, useMemo, useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
} from 'lucide-react'
import { buildCategoryTree, type CategoryTreeNode } from '../../lib/category-tree'
import { cn } from '../../lib/utils'
import type { Category } from '../../types/api'

type CategoryListProps = {
  categories: Category[]
  selectedCategoryId: number | null
  onSelect: (categoryId: number | null) => void
  disabled?: boolean
}

function CategoryList({
  categories,
  selectedCategoryId,
  onSelect,
  disabled = false,
}: CategoryListProps) {
  const tree = useMemo(() => buildCategoryTree(categories), [categories])
  const [expandedIds, setExpandedIds] = useState<number[]>([])

  useEffect(() => {
    if (selectedCategoryId === null) {
      return
    }

    const nextExpandedIds = new Set<number>()

    function walk(nodes: CategoryTreeNode[], ancestors: number[] = []) {
      nodes.forEach((node) => {
        if (node.id === selectedCategoryId) {
          ancestors.forEach((ancestorId) => nextExpandedIds.add(ancestorId))
        }

        if (node.children.length) {
          walk(node.children, [...ancestors, node.id])
        }
      })
    }

    walk(tree)

    if (nextExpandedIds.size > 0) {
      setExpandedIds((currentIds) =>
        Array.from(new Set([...currentIds, ...nextExpandedIds])),
      )
    }
  }, [selectedCategoryId, tree])

  function toggleExpanded(categoryId: number) {
    setExpandedIds((currentIds) =>
      currentIds.includes(categoryId)
        ? currentIds.filter((id) => id !== categoryId)
        : [...currentIds, categoryId],
    )
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#171410]">
          Categories
        </h3>
      </div>

      <div className="overflow-hidden border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea]">
        <button
          className={cn(
            'flex w-full items-center justify-between border-b border-[rgba(143,110,22,0.12)] px-4 py-3 text-left text-sm transition-colors',
            selectedCategoryId === null
              ? 'bg-[#f3e6cc] text-[#171410]'
              : 'text-[rgba(40,40,37,0.72)] hover:bg-[#f7edd7] hover:text-[#171410]',
          )}
          disabled={disabled}
          onClick={() => onSelect(null)}
          type="button"
        >
          <span className="font-medium">All products</span>
        </button>

        {tree.length ? (
          <div className="p-2">
            {tree.map((node) => (
              <CategoryBranch
                disabled={disabled}
                expandedIds={expandedIds}
                key={node.id}
                level={0}
                node={node}
                onSelect={onSelect}
                onToggleExpanded={toggleExpanded}
                selectedCategoryId={selectedCategoryId}
              />
            ))}
          </div>
        ) : (
          <div className="px-4 py-3 text-sm text-[rgba(40,40,37,0.72)]">
            No categories yet.
          </div>
        )}
      </div>
    </section>
  )
}

type CategoryBranchProps = {
  node: CategoryTreeNode
  level: number
  selectedCategoryId: number | null
  expandedIds: number[]
  disabled: boolean
  onSelect: (categoryId: number) => void
  onToggleExpanded: (categoryId: number) => void
}

function CategoryBranch({
  node,
  level,
  selectedCategoryId,
  expandedIds,
  disabled,
  onSelect,
  onToggleExpanded,
}: CategoryBranchProps) {
  const hasChildren = node.children.length > 0
  const isExpanded = expandedIds.includes(node.id)
  const isSelected = selectedCategoryId === node.id

  return (
    <div>
      <div
        className="flex items-center gap-1"
        style={{ paddingLeft: `${level * 16}px` }}
      >
        {hasChildren ? (
          <button
            aria-label={isExpanded ? 'Collapse category' : 'Expand category'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#b8923e] transition-colors hover:bg-[rgba(143,110,22,0.08)]"
            disabled={disabled}
            onClick={() => onToggleExpanded(node.id)}
            type="button"
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
        ) : (
          <span className="inline-flex h-8 w-8 items-center justify-center text-[#c8ae74]">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          </span>
        )}

        <button
          className={cn(
            'flex min-h-10 flex-1 items-center gap-2 px-3 py-2 text-left text-sm transition-colors',
            isSelected
              ? 'bg-[#f3e6cc] text-[#171410]'
              : 'text-[rgba(40,40,37,0.72)] hover:bg-[#f7edd7] hover:text-[#171410]',
          )}
          disabled={disabled}
          onClick={() => onSelect(node.id)}
          type="button"
        >
          {hasChildren ? (
            isExpanded ? (
              <FolderOpen className="h-4 w-4 text-[#b8923e]" />
            ) : (
              <Folder className="h-4 w-4 text-[#b8923e]" />
            )
          ) : (
            <Folder className="h-4 w-4 text-[#d8c08a]" />
          )}
          <span className="flex-1 font-medium">{node.name}</span>
          {hasChildren ? (
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#b8923e]">
              {node.children.length}
            </span>
          ) : null}
        </button>
      </div>

      {hasChildren && isExpanded ? (
        <div className="py-1">
          {node.children.map((child) => (
            <CategoryBranch
              disabled={disabled}
              expandedIds={expandedIds}
              key={child.id}
              level={level + 1}
              node={child}
              onSelect={onSelect}
              onToggleExpanded={onToggleExpanded}
              selectedCategoryId={selectedCategoryId}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default CategoryList
