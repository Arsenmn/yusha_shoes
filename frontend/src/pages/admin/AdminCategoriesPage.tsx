import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import ImageUploadField from '../../components/admin/ImageUploadField'
import CategoryTreeSelect from '../../components/categories/CategoryTreeSelect'
import { cn } from '../../lib/utils'
import {
  buildCategoryTree,
  getCategoryDescendantIds,
  getCategoryPath,
  type CategoryTreeNode,
} from '../../lib/category-tree'
import { ApiError } from '../../services/api'
import {
  createCategory,
  deleteCategory,
  getAdminCategories,
  updateCategory,
} from '../../services/admin'
import type { Category, CategoryFormValues } from '../../types/api'
import { clearAdminToken, getAdminToken } from '../../utils/auth'

const emptyForm: CategoryFormValues = {
  name: '',
  parentId: '',
  imageUrl: '',
}

const eyebrowClass =
  'mb-[0.9rem] text-xs font-bold uppercase tracking-[0.16em] text-[#9a6e00]'
const copyClass = 'text-[#81662a]'
const adminPageClass = 'grid content-start gap-3'
const adminHeaderClass =
  'flex flex-col items-start justify-between gap-4 min-[721px]:flex-row'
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
const fieldClass = 'grid gap-3'
const fieldLabelClass = 'text-[0.9rem] font-bold text-[#513b08]'
const fieldControlClass =
  'min-h-[3.3rem] w-full rounded-2xl border border-[rgba(143,110,22,0.16)] bg-[#fffef9] px-4 py-[0.85rem] text-[#513b08]'
const formActionsClass = 'mt-1 flex flex-wrap items-center gap-3'

function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [formValues, setFormValues] = useState<CategoryFormValues>(emptyForm)
  const [editingCategoryId, setEditingCategoryId] = useState<number | null>(null)
  const [presetParentCategory, setPresetParentCategory] = useState<Category | null>(
    null,
  )
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const isSubcategory = formValues.parentId !== ''
  const selectedParentName =
    categories.find((category) => category.id === Number(formValues.parentId))
      ?.name ?? null
  const categoryTree = buildCategoryTree(categories)

  useEffect(() => {
    void loadCategories()
  }, [])

  async function loadCategories() {
    const token = getAdminToken()

    if (!token) {
      setError('Admin token is missing. Please log in again.')
      setIsLoading(false)
      return
    }

    try {
      setError(null)
      setIsLoading(true)
      const response = await getAdminCategories(token)
      setCategories(response)
    } catch (requestError) {
      handleAdminError(requestError, setError)
    } finally {
      setIsLoading(false)
    }
  }

  function resetForm() {
    setFormValues(emptyForm)
    setEditingCategoryId(null)
    setPresetParentCategory(null)
  }

  function handleEdit(category: Category) {
    setEditingCategoryId(category.id)
    setPresetParentCategory(null)
    setFormValues({
      name: category.name,
      parentId: category.parentId === null ? '' : String(category.parentId),
      imageUrl: category.imageUrl ?? '',
    })
    setError(null)
  }

  function startCreateSubcategory(parentCategory: Category) {
    setEditingCategoryId(null)
    setPresetParentCategory(parentCategory)
    setFormValues({
      name: '',
      parentId: String(parentCategory.id),
      imageUrl: '',
    })
    setError(null)
  }

  function startCreateCategory() {
    resetForm()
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

      if (
        editingCategoryId === null &&
        presetParentCategory !== null &&
        !formValues.parentId
      ) {
        setError('Choose a parent category for this subcategory.')
        return
      }

      const payload = {
        name: formValues.name.trim(),
        parentId: formValues.parentId ? Number(formValues.parentId) : null,
        ...(formValues.imageUrl.trim()
          ? { imageUrl: formValues.imageUrl.trim() }
          : {}),
      }
      const expectedParentId = payload.parentId ?? null

      if (editingCategoryId === null) {
        const created = await createCategory(token, payload)

        if ((created.parentId ?? null) !== expectedParentId) {
          setError(
            expectedParentId === null
              ? 'Category was saved, but the backend response is inconsistent.'
              : 'Subcategory was not persisted by the backend. Restart the backend and apply the category_tree Prisma migration.',
          )
          await loadCategories()
          return
        }

        setCategories((currentCategories) => [created, ...currentCategories])
      } else {
        const updated = await updateCategory(token, editingCategoryId, payload)

        if ((updated.parentId ?? null) !== expectedParentId) {
          setError(
            expectedParentId === null
              ? 'Category was saved, but the backend response is inconsistent.'
              : 'Subcategory change was not persisted by the backend. Restart the backend and apply the category_tree Prisma migration.',
          )
          await loadCategories()
          return
        }

        setCategories((currentCategories) =>
          currentCategories.map((category) =>
            category.id === updated.id ? updated : category,
          ),
        )
      }

      resetForm()
    } catch (requestError) {
      handleAdminError(requestError, setError)
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDelete(categoryId: number) {
    const token = getAdminToken()
    if (!token) {
      setError('Admin token is missing. Please log in again.')
      return
    }

    const confirmed = window.confirm(
      'Delete this category? This only works if no products are attached to it.',
    )

    if (!confirmed) {
      return
    }

    try {
      setError(null)
      await deleteCategory(token, categoryId)
      setCategories((currentCategories) =>
        currentCategories.filter((category) => category.id !== categoryId),
      )

      if (editingCategoryId === categoryId) {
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
          <p className={eyebrowClass}>Categories</p>
          <h1>Manage landing page categories</h1>
          <p className={copyClass}>
            Create, edit, and delete categories that group products on the
            storefront.
          </p>
        </div>
        <div className={adminMetaClass}>
          <span className={badgeClass}>{categories.length} total</span>
          <button
            className={buttonPrimaryClass}
            onClick={startCreateCategory}
            type="button"
          >
            New top-level category
          </button>
          <button
            className={buttonSecondaryClass}
            onClick={() => void loadCategories()}
            type="button"
          >
            Refresh
          </button>
        </div>
      </div>

      <section className="grid items-start gap-3 min-[1101px]:grid-cols-[minmax(20rem,28rem)_minmax(0,1fr)]">
        <article className={`${adminCardClass} min-[1101px]:sticky min-[1101px]:top-4`}>
          <strong>
            {editingCategoryId === null ? 'Create category' : 'Edit category'}
          </strong>
          <p className={copyClass}>
            Build parent categories and subcategories for both the storefront
            catalogue and product assignment.
          </p>

          <form className={formGridClass} onSubmit={handleSubmit}>
            {presetParentCategory && editingCategoryId === null ? (
              <div className="grid gap-3 rounded-[1.35rem] border border-[rgba(143,110,22,0.14)] bg-[#fff8e7] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[#9a6e00]">
                      Creating subcategory
                    </p>
                    <p className="text-[#513b08]">
                      Parent category: <strong>{presetParentCategory.name}</strong>
                    </p>
                  </div>
                  <button
                    className={buttonSecondaryClass}
                    onClick={() => {
                      setPresetParentCategory(null)
                      setFormValues((currentValues) => ({
                        ...currentValues,
                        parentId: '',
                      }))
                    }}
                    type="button"
                  >
                    Remove parent
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid gap-3 rounded-[1.35rem] border border-[rgba(143,110,22,0.12)] bg-[#fffaf0] p-4">
                <p className="text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[#9a6e00]">
                  Top-level category
                </p>
                <p className={copyClass}>
                  This form creates a normal category unless you open it from a
                  specific parent using <strong>Add subcategory</strong>.
                </p>
              </div>
            )}

            <label className={fieldClass}>
              <span className={fieldLabelClass}>
                {isSubcategory ? 'Subcategory name' : 'Category name'}
              </span>
              <input
                className={fieldControlClass}
                placeholder={isSubcategory ? "Girls' shoes" : 'Shoes'}
                required
                value={formValues.name}
                onChange={(event) =>
                  setFormValues((currentValues) => ({
                    ...currentValues,
                    name: event.target.value,
                  }))
                }
              />
            </label>

            <label className={fieldClass}>
              <span className={fieldLabelClass}>Parent category</span>
              <p className={copyClass}>
                {isSubcategory
                  ? selectedParentName
                    ? `This item will be created inside "${selectedParentName}".`
                    : 'Choose which main category this subcategory belongs to.'
                  : 'Leave this as top-level when you want a main category like "Shoes".'}
              </p>
              {presetParentCategory && editingCategoryId === null ? (
                <div className="rounded-2xl border border-[rgba(143,110,22,0.16)] bg-[#fffef9] px-4 py-[0.95rem] text-[#513b08]">
                  {presetParentCategory.name}
                </div>
              ) : (
                <CategoryTreeSelect
                  allowClear
                  categories={categories}
                  clearLabel="Top-level category"
                  excludedIds={
                    editingCategoryId === null
                      ? []
                      : [
                          editingCategoryId,
                          ...getCategoryDescendantIds(
                            categories,
                            editingCategoryId,
                          ),
                        ]
                  }
                  onSelect={(categoryId) =>
                    setFormValues((currentValues) => ({
                      ...currentValues,
                      parentId: categoryId === null ? '' : String(categoryId),
                    }))
                  }
                  selectedId={formValues.parentId ? Number(formValues.parentId) : null}
                  tone="admin"
                />
              )}
            </label>

            <ImageUploadField
              label="Category image"
              onChange={(imageUrl) =>
                setFormValues((currentValues) => ({
                  ...currentValues,
                  imageUrl,
                }))
              }
              token={getAdminToken() ?? ''}
              value={formValues.imageUrl}
            />

            {error ? <p className="text-[#9d4a37]">{error}</p> : null}

            <div className={formActionsClass}>
              <button className={buttonPrimaryClass} disabled={isSubmitting} type="submit">
                {isSubmitting
                  ? 'Saving...'
                  : editingCategoryId === null
                    ? 'Create category'
                    : 'Save changes'}
              </button>
              {editingCategoryId !== null ? (
                <button
                  className={buttonSecondaryClass}
                  onClick={resetForm}
                  type="button"
                >
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>
        </article>

        <div className="grid gap-3">
          {isLoading ? (
            <article className={adminCardClass}>
              <strong>Loading categories...</strong>
            </article>
          ) : categories.length ? (
            <div className="grid gap-4">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#9a6e00]">
                Top-level categories
              </p>
              {categoryTree.map((category) => (
                <CategoryBranch
                  badgeClass={badgeClass}
                  buttonDangerClass={buttonDangerClass}
                  buttonPrimaryClass={buttonPrimaryClass}
                  buttonSecondaryClass={buttonSecondaryClass}
                  categories={categories}
                  category={category}
                  copyClass={copyClass}
                  formActionsClass={formActionsClass}
                  key={category.id}
                  onAddSubcategory={startCreateSubcategory}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
            </div>
          ) : (
            <article className={adminCardClass}>
              <strong>No categories yet</strong>
              <p className={copyClass}>
                Create the first one to make storefront filtering useful.
              </p>
            </article>
          )}
        </div>
      </section>
    </div>
  )
}

type CategoryBranchProps = {
  category: CategoryTreeNode
  categories: Category[]
  copyClass: string
  badgeClass: string
  buttonPrimaryClass: string
  buttonSecondaryClass: string
  buttonDangerClass: string
  formActionsClass: string
  level?: number
  onEdit: (category: Category) => void
  onAddSubcategory: (category: Category) => void
  onDelete: (categoryId: number) => void
}

function CategoryBranch({
  category,
  categories,
  copyClass,
  badgeClass,
  buttonPrimaryClass,
  buttonSecondaryClass,
  buttonDangerClass,
  formActionsClass,
  level = 0,
  onEdit,
  onAddSubcategory,
  onDelete,
}: CategoryBranchProps) {
  const isRoot = level === 0

  return (
    <article
      className={cn(
        'grid gap-4 border border-[rgba(143,110,22,0.1)] bg-white/82 p-[1.35rem] shadow-[0_1.2rem_2.4rem_rgba(177,145,72,0.1)]',
        isRoot ? 'rounded-[1.6rem]' : 'rounded-[1.25rem] bg-[#fff9ee]',
      )}
      style={{
        marginLeft: level === 0 ? undefined : `${level * 20}px`,
      }}
    >
      <CategoryCard
        badgeClass={badgeClass}
        buttonDangerClass={buttonDangerClass}
        buttonPrimaryClass={buttonPrimaryClass}
        buttonSecondaryClass={buttonSecondaryClass}
        category={category}
        categories={categories}
        copyClass={copyClass}
        formActionsClass={formActionsClass}
        onAddSubcategory={onAddSubcategory}
        onDelete={onDelete}
        onEdit={onEdit}
        showTypeLabel={!isRoot}
      />

      {category.children.length ? (
        <div className="grid gap-3 border-t border-[rgba(143,110,22,0.12)] pt-4">
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#9a6e00]">
            Inside {category.name}
          </p>
          <div className="grid gap-3">
            {category.children.map((child) => (
              <CategoryBranch
                badgeClass={badgeClass}
                buttonDangerClass={buttonDangerClass}
                buttonPrimaryClass={buttonPrimaryClass}
                buttonSecondaryClass={buttonSecondaryClass}
                categories={categories}
                category={child}
                copyClass={copyClass}
                formActionsClass={formActionsClass}
                key={child.id}
                level={level + 1}
                onAddSubcategory={onAddSubcategory}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
          </div>
        </div>
      ) : null}
    </article>
  )
}

type CategoryCardProps = {
  category: CategoryTreeNode
  categories: Category[]
  copyClass: string
  badgeClass: string
  buttonPrimaryClass: string
  buttonSecondaryClass: string
  buttonDangerClass: string
  formActionsClass: string
  className?: string
  showTypeLabel?: boolean
  onEdit: (category: Category) => void
  onAddSubcategory: (category: Category) => void
  onDelete: (categoryId: number) => void
}

function CategoryCard({
  category,
  categories,
  copyClass,
  badgeClass,
  buttonPrimaryClass,
  buttonSecondaryClass,
  buttonDangerClass,
  formActionsClass,
  className,
  showTypeLabel = false,
  onEdit,
  onAddSubcategory,
  onDelete,
}: CategoryCardProps) {
  return (
    <div className={className}>
      {showTypeLabel ? (
        <p className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#9a6e00]">
          Subcategory
        </p>
      ) : (
        <p className="mb-2 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#9a6e00]">
          Main category
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong>{category.name}</strong>
        <span className={badgeClass}>#{category.id}</span>
      </div>
      <p className={copyClass}>
        {getCategoryPath(categories, category.id) ?? category.slug}
      </p>
      <p className={copyClass}>
        {category.parentId === null
          ? `${category.children.length} subcategories`
          : `Subcategory of ${category.parent?.name ?? `#${category.parentId}`}`}
      </p>
      {category.imageUrl ? (
        <img
          alt={category.name}
          className="aspect-square w-full max-w-56 rounded-2xl border border-[rgba(143,110,22,0.12)] bg-[#fff8da] object-cover"
          src={category.imageUrl}
        />
      ) : null}
      <p className={copyClass}>{category.imageUrl ?? 'No image uploaded yet.'}</p>
      <div className={formActionsClass}>
        {category.parentId === null ? (
          <button
            className={buttonPrimaryClass}
            onClick={() => onAddSubcategory(category)}
            type="button"
          >
            Add subcategory
          </button>
        ) : null}
        <button
          className={buttonSecondaryClass}
          onClick={() => onEdit(category)}
          type="button"
        >
          Edit
        </button>
        <button
          className={buttonDangerClass}
          onClick={() => void onDelete(category.id)}
          type="button"
        >
          Delete
        </button>
      </div>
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

export default AdminCategoriesPage
