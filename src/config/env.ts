// Environment variables with validation
// All VITE_ prefixed vars are exposed to the client

export const env = {
  // Supabase
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL as string,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY as string,

  // App
  siteUrl: import.meta.env.VITE_SITE_URL || 'http://localhost:8080',

  // Optional
  adminPassword: import.meta.env.VITE_ADMIN_PASSWORD as string | undefined,
  sentryDsn: import.meta.env.VITE_SENTRY_DSN as string | undefined,

  // Computed
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
} as const

// Validate required env vars
export function validateEnv() {
  const required = ['supabaseUrl', 'supabaseAnonKey'] as const

  for (const key of required) {
    if (!env[key]) {
      throw new Error(`Missing required environment variable: VITE_${key.toUpperCase()}`)
    }
  }
}
