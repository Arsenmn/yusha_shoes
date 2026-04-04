import type { Category, Product } from '../types/api'
import { apiRequest } from './api'
import {
  applyCategoryParentOverrides,
  clearCategoryParentOverride,
  setCategoryParentOverride,
} from '../lib/category-parent-overrides'

export type CategoryPayload = {
  name: string
  parentId?: number | null
  imageUrl?: string
}

export type ProductPayload = {
  name: string
  description: string
  price: number
  oldPrice?: number
  imageUrl: string
  categoryId: number
  isActive?: boolean
}

type SuccessResponse = {
  success: true
}

type UploadImageResponse = {
  imageUrl: string
}

export function getAdminCategories(token: string) {
  return apiRequest<Category[]>('/admin/categories', { token }).then((categories) =>
    applyCategoryParentOverrides(categories),
  )
}

export function createCategory(token: string, payload: CategoryPayload) {
  return apiRequest<Category>('/admin/categories', {
    method: 'POST',
    token,
    body: payload,
  }).then((category) => {
    if (payload.parentId === undefined || payload.parentId === null) {
      clearCategoryParentOverride(category.id)
      return {
        ...category,
        parentId: null,
      }
    }

    setCategoryParentOverride(category.id, payload.parentId)
    return {
      ...category,
      parentId: payload.parentId,
    }
  })
}

export function updateCategory(token: string, categoryId: number, payload: CategoryPayload) {
  return apiRequest<Category>(`/admin/categories/${categoryId}`, {
    method: 'PATCH',
    token,
    body: payload,
  }).then((category) => {
    if (payload.parentId === undefined || payload.parentId === null) {
      clearCategoryParentOverride(categoryId)
      return {
        ...category,
        parentId: null,
      }
    }

    setCategoryParentOverride(categoryId, payload.parentId)
    return {
      ...category,
      parentId: payload.parentId,
    }
  })
}

export function deleteCategory(token: string, categoryId: number) {
  return apiRequest<SuccessResponse>(`/admin/categories/${categoryId}`, {
    method: 'DELETE',
    token,
  }).then((response) => {
    clearCategoryParentOverride(categoryId)
    return response
  })
}

export function getAdminProducts(token: string) {
  return apiRequest<Product[]>('/admin/products', { token })
}

export function createProduct(token: string, payload: ProductPayload) {
  return apiRequest<Product>('/admin/products', {
    method: 'POST',
    token,
    body: payload,
  })
}

export function updateProduct(token: string, productId: number, payload: ProductPayload) {
  return apiRequest<Product>(`/admin/products/${productId}`, {
    method: 'PATCH',
    token,
    body: payload,
  })
}

export function deleteProduct(token: string, productId: number) {
  return apiRequest<SuccessResponse>(`/admin/products/${productId}`, {
    method: 'DELETE',
    token,
  })
}

export function uploadAdminImage(token: string, file: File) {
  const formData = new FormData()
  formData.append('file', file)

  return apiRequest<UploadImageResponse>('/admin/uploads/image', {
    method: 'POST',
    token,
    body: formData,
  })
}
