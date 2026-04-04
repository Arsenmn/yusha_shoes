import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import ImageUploadField from '../../components/admin/ImageUploadField'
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

function AdminSubcategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [formValues, setFormValues] = useState<CategoryFormValues>(emptyForm)
  const [selectedParentId, setSelectedParentId] = useState<string>('')
  const [editingCategoryId, setEditingCategoryId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const topLevelCategories = useMemo(
    () =>
      categories.filter(
        (category) =>
          category.parentId === null || category.parentId === undefined,
      ),
    [categories],
  )
  const selectedParent =
    topLevelCategories.find((category) => String(category.id) === selectedParentId) ??
    null
  const subcategories = useMemo(
    () =>
      selectedParentId
        ? categories.filter((category) => String(category.parentId) === selectedParentId)
        : [],
    [categories, selectedParentId],
  )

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

  function resetForm(parentId = selectedParentId) {
    setFormValues({
      ...emptyForm,
      parentId,
    })
    setEditingCategoryId(null)
  }

  function handlePickParent(parentId: string) {
    setSelectedParentId(parentId)
    resetForm(parentId)
    setError(null)
  }

  function handleEdit(category: Category) {
    setEditingCategoryId(category.id)
    setSelectedParentId(String(category.parentId ?? ''))
    setFormValues({
      name: category.name,
      parentId: String(category.parentId ?? ''),
      imageUrl: category.imageUrl ?? '',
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

    if (!formValues.parentId) {
      setError('Choose a parent category first.')
      return
    }

    try {
      setError(null)
      setIsSubmitting(true)

      const payload = {
        name: formValues.name.trim(),
        parentId: Number(formValues.parentId),
        ...(formValues.imageUrl.trim()
          ? { imageUrl: formValues.imageUrl.trim() }
          : {}),
      }

      if (editingCategoryId === null) {
        const created = await createCategory(token, payload)
        const normalizedCreated = normalizeSubcategoryResponse(
          created,
          payload.parentId,
          selectedParent,
        )

        if ((created.parentId ?? null) !== payload.parentId) {
          setError(
            'Subcategory was created, but the backend did not return the parent relation correctly. It is shown here using the selected parent. Apply the backend category_tree migration to persist this properly.',
          )
        }

        setCategories((currentCategories) => [normalizedCreated, ...currentCategories])
      } else {
        const updated = await updateCategory(token, editingCategoryId, payload)
        const normalizedUpdated = normalizeSubcategoryResponse(
          updated,
          payload.parentId,
          selectedParent,
        )

        if ((updated.parentId ?? null) !== payload.parentId) {
          setError(
            'Subcategory was updated, but the backend did not return the parent relation correctly. It is shown here using the selected parent. Apply the backend category_tree migration to persist this properly.',
          )
        }

        setCategories((currentCategories) =>
          currentCategories.map((category) =>
            category.id === normalizedUpdated.id ? normalizedUpdated : category,
          ),
        )
      }

      resetForm(payload.parentId.toString())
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

    if (!window.confirm('Delete this subcategory?')) {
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
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={adminPageClass}>
      <div className={adminHeaderClass}>
        <div>
          <p className={eyebrowClass}>Subcategories</p>
          <h1>Manage subcategories by parent</h1>
          <p className={copyClass}>
            First choose a category, then create subcategories attached only to
            that category.
          </p>
        </div>
        <div className={adminMetaClass}>
          <span className={badgeClass}>{subcategories.length} in selected category</span>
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
            {editingCategoryId === null ? 'Create subcategory' : 'Edit subcategory'}
          </strong>
          <p className={copyClass}>
            Pick the parent category first. The subcategory will be attached only
            to that chosen category.
          </p>

          <div className="grid gap-2">
            <span className={fieldLabelClass}>Choose parent category</span>
            {topLevelCategories.length ? (
              <div className="grid gap-2">
                {topLevelCategories.map((category) => (
                  <button
                    className={
                      String(category.id) === selectedParentId
                        ? `${buttonPrimaryClass} justify-between`
                        : `${buttonSecondaryClass} justify-between`
                    }
                    key={category.id}
                    onClick={() => handlePickParent(String(category.id))}
                    type="button"
                  >
                    <span>{category.name}</span>
                    <span className={badgeClass}>#{category.id}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className={`${fieldControlClass} flex items-center`}>
                No categories available yet. Create one in Categories first.
              </div>
            )}
          </div>

          <form className={formGridClass} onSubmit={handleSubmit}>
            <label className={fieldClass}>
              <span className={fieldLabelClass}>Attached to category</span>
              <div className={`${fieldControlClass} flex items-center`}>
                {selectedParent ? selectedParent.name : 'Choose category above'}
              </div>
            </label>

            <label className={fieldClass}>
              <span className={fieldLabelClass}>Subcategory name</span>
              <input
                className={fieldControlClass}
                disabled={!selectedParentId}
                placeholder="Girls' shoes"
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

            <ImageUploadField
              label="Subcategory image"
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
              <button
                className={buttonPrimaryClass}
                disabled={isSubmitting || !selectedParentId}
                type="submit"
              >
                {isSubmitting
                  ? 'Saving...'
                  : editingCategoryId === null
                    ? 'Create subcategory'
                    : 'Save changes'}
              </button>
              {editingCategoryId !== null ? (
                <button
                  className={buttonSecondaryClass}
                  onClick={() => resetForm()}
                  type="button"
                >
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>
        </article>

        <div className="grid gap-3">
          {!selectedParentId ? (
            <article className={adminCardClass}>
              <strong>Choose a category first</strong>
              <p className={copyClass}>
                Pick one of the existing top-level categories to see and create
                its subcategories.
              </p>
            </article>
          ) : isLoading ? (
            <article className={adminCardClass}>
              <strong>Loading subcategories...</strong>
            </article>
          ) : subcategories.length ? (
            subcategories.map((subcategory) => (
              <article className={adminCardClass} key={subcategory.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <strong>{subcategory.name}</strong>
                  <span className={badgeClass}>#{subcategory.id}</span>
                </div>
                <p className={copyClass}>
                  Parent: {selectedParent?.name ?? `#${subcategory.parentId}`}
                </p>
                {subcategory.imageUrl ? (
                  <img
                    alt={subcategory.name}
                    className="aspect-square w-full max-w-56 rounded-2xl border border-[rgba(143,110,22,0.12)] bg-[#fff8da] object-cover"
                    src={subcategory.imageUrl}
                  />
                ) : null}
                <p className={copyClass}>
                  {subcategory.imageUrl ?? 'No image uploaded yet.'}
                </p>
                <div className={formActionsClass}>
                  <button
                    className={buttonSecondaryClass}
                    onClick={() => handleEdit(subcategory)}
                    type="button"
                  >
                    Edit
                  </button>
                  <button
                    className={buttonDangerClass}
                    onClick={() => void handleDelete(subcategory.id)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))
          ) : (
            <article className={adminCardClass}>
              <strong>No subcategories yet</strong>
              <p className={copyClass}>
                Create the first subcategory for{' '}
                <strong>{selectedParent?.name}</strong>.
              </p>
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

export default AdminSubcategoriesPage

function normalizeSubcategoryResponse(
  category: Category,
  parentId: number,
  parentCategory: Category | null,
): Category {
  return {
    ...category,
    parentId,
    parent: parentCategory
      ? {
          id: parentCategory.id,
          name: parentCategory.name,
          slug: parentCategory.slug,
          imageUrl: parentCategory.imageUrl,
          parentId: parentCategory.parentId,
        }
      : category.parent,
  }
}
