export type Category = {
  id: number
  name: string
  slug: string
  imageUrl: string | null
  parentId: number | null
  parent?: ProductCategory
  createdAt: string
  updatedAt: string
}

export type ProductCategory = Pick<Category, 'id' | 'name' | 'slug' | 'imageUrl' | 'parentId'>

export type Product = {
  id: number
  name: string
  slug: string
  description: string
  price: number
  oldPrice: number | null
  imageUrl: string
  categoryId: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  category?: ProductCategory
}

export type LoginPayload = {
  login: string
  password: string
}

export type LoginResponse = {
  accessToken: string
  tokenType: string
}

export type CategoryFormValues = {
  name: string
  parentId: string
  imageUrl: string
}

export type ProductFormValues = {
  name: string
  description: string
  price: string
  oldPrice: string
  imageUrl: string
  categoryId: string
  isActive: boolean
}
