import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import ImageUploadField from '../../components/admin/ImageUploadField'
import CategoryTreeSelect from '../../components/categories/CategoryTreeSelect'
import { getCategoryPath } from '../../lib/category-tree'
import { ApiError } from '../../services/api'
import {
  createProduct,
  deleteProduct,
  getAdminCategories,
  getAdminProducts,
  updateProduct,
} from '../../services/admin'
import type { Category, Product, ProductFormValues } from '../../types/api'
import { clearAdminToken, getAdminToken } from '../../utils/auth'

const emptyForm: ProductFormValues = {
  name: '',
  description: '',
  price: '',
  oldPrice: '',
  imageUrl: '',
  categoryId: '',
  isActive: true,
}

const eyebrowClass = 'mb-[0.9rem] text-xs font-bold uppercase tracking-[0.16em] text-[#9a6e00]'
const copyClass = 'text-[#81662a]'
const adminPageClass = 'grid content-start gap-3'
const adminHeaderClass = 'flex flex-col items-start justify-between gap-4 min-[721px]:flex-row'
const adminMetaClass = 'grid content-start justify-items-start gap-3'
const badgeClass =
  'rounded-full bg-[rgba(255,227,126,0.24)] px-[0.7rem] py-[0.45rem] text-[0.82rem] font-bold text-[#9a6e00]'
const buttonBaseClass =
  'inline-flex min-h-[3.25rem] items-center justify-center rounded-full px-[1.35rem] py-[0.85rem] font-bold transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-[2px]'
const buttonPrimaryClass = `${buttonBaseClass} bg-[linear-gradient(180deg,#ffe57f_0%,#ffd24c_100%)] text-[#5a4105] shadow-[0_1rem_2rem_rgba(210,162,31,0.18)]`
const buttonSecondaryClass = `${buttonBaseClass} border border-[rgba(143,110,22,0.16)] bg-white/72 text-[#513b08]`
const buttonDangerClass = `${buttonSecondaryClass} border-[rgba(171,81,59,0.2)] bg-[rgba(255,244,241,0.92)] text-[#9d4a37]`
const adminCardClass =
  'flex min-h-full flex-col gap-3 rounded-[1.6rem] border border-[rgba(143,110,22,0.1)] bg-white/82 p-[1.35rem] shadow-[0_1.2rem_2.4rem_rgba(177,145,72,0.1)]'
const formGridClass = 'grid gap-3'
const formColumnsClass = 'grid gap-3 min-[721px]:grid-cols-2'
const fieldClass = 'grid gap-3'
const fieldLabelClass = 'text-[0.9rem] font-bold text-[#513b08]'
const fieldControlClass =
  'min-h-[3.3rem] w-full rounded-2xl border border-[rgba(143,110,22,0.16)] bg-[#fffef9] px-4 py-[0.85rem] text-[#513b08]'
const formActionsClass = 'mt-1 flex flex-wrap items-center gap-3'

function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [formValues, setFormValues] = useState<ProductFormValues>(emptyForm)
  const [editingProductId, setEditingProductId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const parsedPrice = Number(formValues.price)
  const parsedOldPrice = formValues.oldPrice.trim() ? Number(formValues.oldPrice) : null
  const hasDiscountError =
    parsedOldPrice !== null &&
    !Number.isNaN(parsedPrice) &&
    !Number.isNaN(parsedOldPrice) &&
    parsedOldPrice <= parsedPrice

  useEffect(() => {
    void loadAdminData()
  }, [])

  async function loadAdminData() {
    const token = getAdminToken()

    if (!token) {
      setError('Admin token is missing. Please log in again.')
      setIsLoading(false)
      return
    }

    try {
      setError(null)
      setIsLoading(true)
      const [productsResponse, categoriesResponse] = await Promise.all([
        getAdminProducts(token),
        getAdminCategories(token),
      ])
      setProducts(productsResponse)
      setCategories(categoriesResponse)

      if (!formValues.categoryId && categoriesResponse[0]) {
        setFormValues((currentValues) => ({
          ...currentValues,
          categoryId: String(categoriesResponse[0].id),
        }))
      }
    } catch (requestError) {
      handleAdminError(requestError, setError)
    } finally {
      setIsLoading(false)
    }
  }

  function resetForm() {
    setFormValues({
      ...emptyForm,
      categoryId: categories[0] ? String(categories[0].id) : '',
    })
    setEditingProductId(null)
  }

  function handleEdit(product: Product) {
    setEditingProductId(product.id)
    setFormValues({
      name: product.name,
      description: product.description,
      price: String(product.price),
      oldPrice: product.oldPrice === null ? '' : String(product.oldPrice),
      imageUrl: product.imageUrl,
      categoryId: String(product.categoryId),
      isActive: product.isActive,
    })
    setError(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const token = getAdminToken()
    if (!token) {
      setError('Admin token is missing. Please log in again.')
      return
    }

    try {
      setError(null)
      setIsSubmitting(true)

      const payload = {
        name: formValues.name.trim(),
        description: formValues.description.trim(),
        price: Number(formValues.price),
        imageUrl: formValues.imageUrl.trim(),
        categoryId: Number(formValues.categoryId),
        isActive: formValues.isActive,
        ...(formValues.oldPrice.trim() ? { oldPrice: Number(formValues.oldPrice) } : {}),
      }

      if (editingProductId === null) {
        const created = await createProduct(token, payload)
        setProducts((currentProducts) => [created, ...currentProducts])
      } else {
        const updated = await updateProduct(token, editingProductId, payload)
        setProducts((currentProducts) =>
          currentProducts.map((product) => (product.id === updated.id ? updated : product)),
        )
      }

      resetForm()
    } catch (requestError) {
      handleAdminError(requestError, setError)
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDelete(productId: number) {
    const token = getAdminToken()
    if (!token) {
      setError('Admin token is missing. Please log in again.')
      return
    }

    if (!window.confirm('Delete this product from the storefront?')) {
      return
    }

    try {
      setError(null)
      await deleteProduct(token, productId)
      setProducts((currentProducts) => currentProducts.filter((product) => product.id !== productId))

      if (editingProductId === productId) {
        resetForm()
      }
    } catch (requestError) {
      handleAdminError(requestError, setError)
    }
  }

  return (
    <div className={adminPageClass}>
      <div className={adminHeaderClass}>
        <div>
          <p className={eyebrowClass}>Products</p>
          <h1>Manage storefront products</h1>
          <p className={copyClass}>Add products, connect them to categories, and control whether they appear on the landing page.</p>
        </div>
        <div className={adminMetaClass}>
          <span className={badgeClass}>{products.length} total</span>
          <button className={buttonSecondaryClass} onClick={() => void loadAdminData()} type="button">
            Refresh
          </button>
        </div>
      </div>

      <section className="grid items-start gap-3 min-[1101px]:grid-cols-[minmax(20rem,28rem)_minmax(0,1fr)]">
        <article className={`${adminCardClass} min-[1101px]:sticky min-[1101px]:top-4`}>
          <strong>{editingProductId === null ? 'Create product' : 'Edit product'}</strong>
          <p className={copyClass}>Products marked inactive stay in admin but drop out of the public catalog.</p>

          <form className={formGridClass} onSubmit={handleSubmit}>
            <label className={fieldClass}>
              <span className={fieldLabelClass}>Name</span>
              <input
                className={fieldControlClass}
                required
                value={formValues.name}
                onChange={(event) =>
                  setFormValues((currentValues) => ({ ...currentValues, name: event.target.value }))
                }
              />
            </label>

            <label className={fieldClass}>
              <span className={fieldLabelClass}>Description</span>
              <textarea
                className={fieldControlClass}
                required
                rows={4}
                value={formValues.description}
                onChange={(event) =>
                  setFormValues((currentValues) => ({
                    ...currentValues,
                    description: event.target.value,
                  }))
                }
              />
            </label>

            <div className={formColumnsClass}>
              <label className={fieldClass}>
                <span className={fieldLabelClass}>Price</span>
                <input
                  className={fieldControlClass}
                  min="0"
                  required
                  step="0.01"
                  type="number"
                  value={formValues.price}
                  onChange={(event) =>
                    setFormValues((currentValues) => ({ ...currentValues, price: event.target.value }))
                  }
                />
              </label>

              <label className={fieldClass}>
                <span className={fieldLabelClass}>Original price before discount</span>
                <input
                  className={fieldControlClass}
                  min="0"
                  step="0.01"
                  type="number"
                  value={formValues.oldPrice}
                  onChange={(event) =>
                    setFormValues((currentValues) => ({ ...currentValues, oldPrice: event.target.value }))
                  }
                />
              </label>
            </div>

            <p className="mt-[-0.15rem] text-[0.92rem] text-[#81662a]">
              Optional. Set a higher original price to show the product as discounted.
            </p>

            <ImageUploadField
              label="Product image"
              onChange={(imageUrl) =>
                setFormValues((currentValues) => ({
                  ...currentValues,
                  imageUrl,
                }))
              }
              token={getAdminToken() ?? ''}
              value={formValues.imageUrl}
            />

            <div className={formColumnsClass}>
              <div className={fieldClass}>
                <span className={fieldLabelClass}>Category</span>
                <CategoryTreeSelect
                  categories={categories}
                  disabled={categories.length === 0}
                  onSelect={(categoryId) =>
                    setFormValues((currentValues) => ({
                      ...currentValues,
                      categoryId: categoryId === null ? '' : String(categoryId),
                    }))
                  }
                  selectedId={formValues.categoryId ? Number(formValues.categoryId) : null}
                  tone="admin"
                />
              </div>

              <div className="grid content-end gap-3">
                <span className={fieldLabelClass}>Visibility</span>
                <div className="flex min-h-[3.3rem] flex-wrap items-center gap-3 rounded-2xl border border-[rgba(143,110,22,0.16)] bg-[#fffef9] px-4 py-[0.85rem]">
                  <input
                    className="h-[1.1rem] w-[1.1rem]"
                    checked={formValues.isActive}
                    type="checkbox"
                    onChange={(event) =>
                      setFormValues((currentValues) => ({
                        ...currentValues,
                        isActive: event.target.checked,
                      }))
                    }
                  />
                  <span>Show on landing page</span>
                </div>
              </div>
            </div>

            {hasDiscountError ? (
              <p className="text-[#9d4a37]">Original price must be higher than the current price.</p>
            ) : null}
            {error ? <p className="text-[#9d4a37]">{error}</p> : null}

            <div className={formActionsClass}>
              <button
                className={buttonPrimaryClass}
                disabled={
                  isSubmitting ||
                  categories.length === 0 ||
                  !formValues.imageUrl ||
                  hasDiscountError
                }
                type="submit"
              >
                {isSubmitting ? 'Saving...' : editingProductId === null ? 'Create product' : 'Save changes'}
              </button>
              {editingProductId !== null ? (
                <button className={buttonSecondaryClass} onClick={resetForm} type="button">
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>
        </article>

        <div className="grid gap-3 min-[721px]:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
          {isLoading ? (
            <article className={adminCardClass}>
              <strong>Loading products...</strong>
            </article>
          ) : categories.length === 0 ? (
            <article className={adminCardClass}>
              <strong>Create a category first</strong>
              <p className={copyClass}>Products require a category, so start in the Categories section.</p>
            </article>
          ) : products.length ? (
            products.map((product) => (
              <article className={adminCardClass} key={product.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <strong>{product.name}</strong>
                  <span className={badgeClass}>{product.isActive ? 'Active' : 'Hidden'}</span>
                </div>
                <p className={copyClass}>
                  {getCategoryPath(categories, product.categoryId) ??
                    product.category?.name ??
                    `Category #${product.categoryId}`}
                </p>
                <p className={copyClass}>{product.description}</p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <strong>${product.price.toFixed(2)}</strong>
                  {product.oldPrice !== null ? <span className={badgeClass}>${product.oldPrice.toFixed(2)}</span> : null}
                </div>
                {product.oldPrice !== null && product.oldPrice > product.price ? (
                  <p className="mt-[-0.2rem] text-[0.85rem] font-bold uppercase tracking-[0.06em] text-[#513b08]">
                    Sale {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% off
                  </p>
                ) : null}
                <img
                  alt={product.name}
                  className="aspect-square w-full max-w-56 rounded-2xl border border-[rgba(143,110,22,0.12)] bg-[#fff8da] object-cover"
                  src={product.imageUrl}
                />
                <p className={copyClass}>{product.imageUrl}</p>
                <div className={formActionsClass}>
                  <button className={buttonSecondaryClass} onClick={() => handleEdit(product)} type="button">
                    Edit
                  </button>
                  <button
                    className={buttonDangerClass}
                    onClick={() => void handleDelete(product.id)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))
          ) : (
            <article className={adminCardClass}>
              <strong>No products yet</strong>
              <p className={copyClass}>Add the first product and it will show on the landing page while active.</p>
            </article>
          )}
        </div>
      </section>
    </div>
  )
}

function handleAdminError(error: unknown, setError: (message: string) => void) {
  if (error instanceof ApiError && error.status === 401) {
    clearAdminToken()
    setError('Session expired. Please log in again.')
    return
  }

  setError(error instanceof Error ? error.message : 'Request failed.')
}

export default AdminProductsPage
