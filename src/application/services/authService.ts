import { apiClient } from '@infrastructure/api/client'
import type { AuthUser, LoginCredentials } from '@domain/models/User'
import type { ApiResponse } from '@shared/types'

class AuthService {
  async login(email: string, password: string): Promise<ApiResponse<AuthUser>> {
    const credentials: LoginCredentials = { email, password }
    return apiClient.post<AuthUser>('/auth/login', credentials)
  }

  async logout(): Promise<ApiResponse<void>> {
    return apiClient.post('/auth/logout')
  }

  async refreshToken(refreshToken: string): Promise<ApiResponse<{ token: string }>> {
    return apiClient.post('/auth/refresh', { refreshToken })
  }

  async getCurrentUser(): Promise<ApiResponse<AuthUser>> {
    return apiClient.get<AuthUser>('/auth/me')
  }
}

export const authService = new AuthService()

