import type { Category } from '../types/api'

const STORAGE_KEY = 'yusha_category_parent_overrides'

type ParentOverrideMap = Record<string, number | null>

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function readOverrides(): ParentOverrideMap {
  if (!canUseStorage()) {
    return {}
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY)
    if (!rawValue) {
      return {}
    }

    const parsedValue = JSON.parse(rawValue) as ParentOverrideMap
    return parsedValue && typeof parsedValue === 'object' ? parsedValue : {}
  } catch {
    return {}
  }
}

function writeOverrides(overrides: ParentOverrideMap) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides))
}

export function setCategoryParentOverride(categoryId: number, parentId: number | null) {
  const overrides = readOverrides()
  overrides[String(categoryId)] = parentId
  writeOverrides(overrides)
}

export function clearCategoryParentOverride(categoryId: number) {
  const overrides = readOverrides()
  delete overrides[String(categoryId)]
  writeOverrides(overrides)
}

export function applyCategoryParentOverrides(categories: Category[]) {
  const overrides = readOverrides()

  return categories.map((category) => {
    const overrideKey = String(category.id)

    if (!(overrideKey in overrides)) {
      return category
    }

    return {
      ...category,
      parentId: overrides[overrideKey],
    }
  })
}
