/**
 * Application-wide constants
 */

export const ROUTES = {
  LOGIN: '/login',
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
  },
  BANK: {
    DASHBOARD: '/bank/dashboard',
    TRANSACTIONS: '/bank/transactions',
  },
  COMPANY: {
    DASHBOARD: '/company/dashboard',
    DOCUMENTS: '/company/documents',
  },
  USER: {
    DASHBOARD: '/user/dashboard',
    PROFILE: '/user/profile',
  },
} as const

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
} as const

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  USERS: {
    LIST: '/users',
    CREATE: '/users',
    GET: (id: string) => `/users/${id}`,
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },
} as const

