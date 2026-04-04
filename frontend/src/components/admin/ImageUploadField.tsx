import { useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'
import { cn } from '../../lib/utils'
import { uploadAdminImage } from '../../services/admin'

type ImageUploadFieldProps = {
  disabled?: boolean
  label: string
  onChange: (imageUrl: string) => void
  token: string
  value: string
}

function ImageUploadField({ disabled = false, label, onChange, token, value }: ImageUploadFieldProps) {
  const [error, setError] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  async function handleUpload(file: File | null) {
    if (!file) {
      return
    }

    if (!token) {
      setError('Admin session missing. Please log in again.')
      return
    }

    try {
      setError(null)
      setIsUploading(true)
      const response = await uploadAdminImage(token, file)
      onChange(response.imageUrl)
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Image upload failed.')
    } finally {
      setIsUploading(false)
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const [file] = Array.from(event.target.files ?? [])
    void handleUpload(file ?? null)
    event.target.value = ''
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    const [file] = Array.from(event.dataTransfer.files ?? [])
    void handleUpload(file ?? null)
  }

  return (
    <div className="grid gap-3">
      <span className="text-[0.9rem] font-bold text-[#513b08]">{label}</span>
      <label
        className={cn(
          'grid min-h-40 cursor-pointer gap-[0.35rem] rounded-2xl border border-dashed border-[rgba(143,110,22,0.28)] bg-[linear-gradient(180deg,#fffef9_0%,#fff8e5_100%)] p-[1.1rem] transition-colors hover:border-[rgba(143,110,22,0.48)] hover:bg-[linear-gradient(180deg,#fff9df_0%,#fff1bf_100%)] [&_input]:hidden',
          isUploading &&
            'border-[rgba(143,110,22,0.48)] bg-[linear-gradient(180deg,#fff9df_0%,#fff1bf_100%)]',
          disabled && 'cursor-not-allowed opacity-70',
        )}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
      >
        <input
          accept="image/*"
          disabled={disabled || isUploading}
          type="file"
          onChange={handleFileChange}
        />
        <strong>{isUploading ? 'Uploading image...' : 'Drop image here or click to choose a file'}</strong>
        <p>{value ? 'Upload a new image to replace the current one.' : 'PNG, JPG, WEBP, or GIF up to 5 MB.'}</p>
      </label>

      {value ? (
        <div className="grid gap-3">
          <img
            alt="Uploaded preview"
            className="aspect-square w-full max-w-56 rounded-2xl border border-[rgba(143,110,22,0.12)] bg-[#fff8da] object-cover"
            src={value}
          />
          <div className="flex flex-wrap items-center gap-3">
            <a className="font-bold text-[#9a6e00]" href={value} rel="noreferrer" target="_blank">
              Open image
            </a>
            <button
              className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full border border-[rgba(143,110,22,0.16)] bg-white/72 px-[1.35rem] py-[0.85rem] font-bold text-[#513b08] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-[2px]"
              type="button"
              onClick={() => onChange('')}
            >
              Remove image
            </button>
          </div>
        </div>
      ) : null}

      {error ? <p className="text-[#9d4a37]">{error}</p> : null}
    </div>
  )
}

export default ImageUploadField
