import type { LoginPayload, LoginResponse } from '../types/api'
import { apiRequest } from './api'

export function loginAdmin(payload: LoginPayload) {
  return apiRequest<LoginResponse>('/auth/login', {
    method: 'POST',
    body: payload,
  })
}
