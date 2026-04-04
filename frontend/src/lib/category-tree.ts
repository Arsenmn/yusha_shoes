import type { Category } from '../types/api'

export type CategoryTreeNode = Category & {
  children: CategoryTreeNode[]
}

function sortCategoriesByName<T extends { name: string }>(items: T[]) {
  return [...items].sort((left, right) => left.name.localeCompare(right.name))
}

export function buildCategoryTree(categories: Category[]) {
  const nodeMap = new Map<number, CategoryTreeNode>()

  categories.forEach((category) => {
    nodeMap.set(category.id, {
      ...category,
      children: [],
    })
  })

  const roots: CategoryTreeNode[] = []

  nodeMap.forEach((node) => {
    if (node.parentId && nodeMap.has(node.parentId)) {
      nodeMap.get(node.parentId)?.children.push(node)
      return
    }

    roots.push(node)
  })

  const sortTree = (nodes: CategoryTreeNode[]): CategoryTreeNode[] =>
    sortCategoriesByName(nodes).map((node) => ({
      ...node,
      children: sortTree(node.children),
    }))

  return sortTree(roots)
}

export function getCategoryPath(categories: Category[], categoryId: number | null) {
  if (categoryId === null) {
    return null
  }

  const categoryMap = new Map(categories.map((category) => [category.id, category]))
  const path: string[] = []
  let currentId: number | null = categoryId

  while (currentId !== null) {
    const currentCategory = categoryMap.get(currentId)

    if (!currentCategory) {
      break
    }

    path.unshift(currentCategory.name)
    currentId = currentCategory.parentId
  }

  return path.join(' / ')
}

export function getCategoryDescendantIds(categories: Category[], categoryId: number) {
  const descendants: number[] = []
  const queue = [categoryId]

  while (queue.length > 0) {
    const currentId = queue.shift()

    if (currentId === undefined) {
      continue
    }

    categories.forEach((category) => {
      if (category.parentId === currentId) {
        descendants.push(category.id)
        queue.push(category.id)
      }
    })
  }

  return descendants
}
