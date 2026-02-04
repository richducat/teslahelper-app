import Link from 'next/link'
import { cookies } from 'next/headers'
import { env, assertEnv } from '@/lib/env'
import { setSession } from '@/lib/session'

export const dynamic = 'force-dynamic'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function CallbackPage({ searchParams }: Props) {
  assertEnv()
  const sp = await searchParams
  const code = typeof sp.code === 'string' ? sp.code : undefined
  const state = typeof sp.state === 'string' ? sp.state : undefined

  const c = await cookies()
  const expectedState = c.get('th_oauth_state')?.value
  const codeVerifier = c.get('th_code_verifier')?.value

  if (!code || !state) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Missing code/state</h1>
        <p>Go back and try again.</p>
        <Link href="/">Home</Link>
      </div>
    )
  }

  if (!expectedState || state !== expectedState || !codeVerifier) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Login validation failed</h1>
        <p>State mismatch or missing verifier. Try again.</p>
        <Link href="/auth/start">Restart login</Link>
      </div>
    )
  }

  const redirectUri = `${env.APP_BASE_URL}/auth/callback`

  const resp = await fetch(`${env.APP_BASE_URL}/api/tesla/exchange`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, codeVerifier, redirectUri }),
    cache: 'no-store',
  })

  const payload = await resp.json().catch(() => ({}))

  if (!resp.ok) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Token exchange failed</h1>
        <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(payload, null, 2)}</pre>
        <Link href="/auth/start">Try again</Link>
      </div>
    )
  }

  await setSession({ tesla: { tokens: { ...payload, created_at: Date.now() } } })

  // clear temp cookies
  c.set('th_oauth_state', '', { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 0 })
  c.set('th_code_verifier', '', { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 0 })

  return (
    <div style={{ padding: 24 }}>
      <h1>Connected</h1>
      <p>Login successful. Go to your dashboard.</p>
      <Link href="/dashboard">Open dashboard</Link>
    </div>
  )
}
