export const env = {
  TESLA_CLIENT_ID: process.env.TESLA_CLIENT_ID!,
  TESLA_CLIENT_SECRET: process.env.TESLA_CLIENT_SECRET!,

  // Fleet region endpoints (NA defaults)
  TESLA_AUTHORIZE_ENDPOINT: process.env.TESLA_AUTHORIZE_ENDPOINT || 'https://auth.tesla.com/oauth2/v3/authorize',
  TESLA_TOKEN_ENDPOINT:
    process.env.TESLA_TOKEN_ENDPOINT || 'https://fleet-auth.prd.na.vn.cloud.tesla.com/oauth2/v3/token',
  TESLA_AUDIENCE: process.env.TESLA_AUDIENCE || 'https://fleet-api.prd.na.vn.cloud.tesla.com',
  TESLA_API_BASE: process.env.TESLA_API_BASE || 'https://fleet-api.prd.na.vn.cloud.tesla.com',

  // App
  APP_BASE_URL: process.env.APP_BASE_URL || 'http://localhost:3000',
  APP_SESSION_SECRET: process.env.APP_SESSION_SECRET!,
} as const

export function assertEnv() {
  const required = ['TESLA_CLIENT_ID', 'TESLA_CLIENT_SECRET', 'APP_SESSION_SECRET'] as const
  for (const k of required) {
    if (!process.env[k]) throw new Error(`Missing env var: ${k}`)
  }
}
