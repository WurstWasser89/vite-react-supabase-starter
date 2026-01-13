// Application constants

export const APP_NAME = 'My App'
export const APP_DESCRIPTION = 'A modern web application'

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  SETTINGS: '/settings',
  ADMIN: '/admin',
} as const

// Query keys for TanStack Query
export const QUERY_KEYS = {
  USER: ['user'],
  PROFILE: ['profile'],
  // Add more as needed
} as const

// Stale times for TanStack Query (in ms)
export const STALE_TIMES = {
  SHORT: 60 * 1000, // 1 minute
  MEDIUM: 5 * 60 * 1000, // 5 minutes
  LONG: 30 * 60 * 1000, // 30 minutes
} as const
