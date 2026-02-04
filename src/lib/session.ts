import { cookies } from 'next/headers'
import { EncryptJWT, jwtDecrypt } from 'jose'
import { env } from './env'

const COOKIE_NAME = 'th_session'

type TeslaTokens = {
  access_token: string
  refresh_token?: string
  expires_in?: number
  token_type?: string
  id_token?: string
  created_at?: number
}

type Session = {
  tesla?: {
    tokens: TeslaTokens
  }
}

function secretKey() {
  // Derive a stable 32-byte key from APP_SESSION_SECRET
  const text = new TextEncoder().encode(env.APP_SESSION_SECRET)
  // If longer than 32 bytes, truncate; if shorter, pad with zeros.
  const key = new Uint8Array(32)
  key.set(text.slice(0, 32))
  return key
}

export async function getSession(): Promise<Session> {
  const c = await cookies()
  const raw = c.get(COOKIE_NAME)?.value
  if (!raw) return {}
  try {
    const { payload } = await jwtDecrypt(raw, secretKey())
    return (payload as Session) || {}
  } catch {
    return {}
  }
}

export async function setSession(session: Session) {
  const c = await cookies()
  const jwt = await new EncryptJWT(session)
    .setProtectedHeader({ alg: 'dir', enc: 'A256GCM' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .encrypt(secretKey())

  c.set(COOKIE_NAME, jwt, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
}

export async function clearSession() {
  const c = await cookies()
  c.set(COOKIE_NAME, '', { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 0 })
}
