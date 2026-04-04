const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/+$/, '') ?? 'http://localhost:3000/api'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown
  token?: string
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { token, headers, body, ...restOptions } = options
  const isBinaryBody =
    body instanceof FormData || body instanceof URLSearchParams || body instanceof Blob
  const isTextBody = typeof body === 'string'
  const shouldSerializeAsJson = body !== undefined && body !== null && !isBinaryBody && !isTextBody
  const requestBody =
    body === undefined || body === null
      ? undefined
      : isTextBody || isBinaryBody
        ? body
        : JSON.stringify(body)

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...restOptions,
    headers: {
      Accept: 'application/json',
      ...(shouldSerializeAsJson ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: requestBody,
  })

  if (!response.ok) {
    let message = 'Request failed'

    try {
      const errorData = (await response.json()) as { message?: string | string[] }

      if (Array.isArray(errorData.message)) {
        message = errorData.message.join(', ')
      } else if (errorData.message) {
        message = errorData.message
      }
    } catch {
      message = response.statusText || message
    }

    throw new ApiError(message, response.status)
  }

  if (response.status === 204) {
    return null as T
  }

  return (await response.json()) as T
}

export { API_BASE_URL }
