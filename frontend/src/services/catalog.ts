import { apiRequest } from './api'
import type { Category, Product } from '../types/api'
import { applyCategoryParentOverrides } from '../lib/category-parent-overrides'

export function getCategories() {
  return apiRequest<Category[]>('/categories').then((categories) =>
    applyCategoryParentOverrides(categories),
  )
}

export function getProducts(categoryId?: number | null) {
  const searchParams = new URLSearchParams()

  if (categoryId) {
    searchParams.set('categoryId', String(categoryId))
  }

  const query = searchParams.toString()

  return apiRequest<Product[]>(`/products${query ? `?${query}` : ''}`)
}

export function getProduct(productId: number) {
  return apiRequest<Product>(`/products/${productId}`)
}
