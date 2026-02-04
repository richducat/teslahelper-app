import { NextResponse } from 'next/server'
import { assertEnv, env } from '@/lib/env'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  assertEnv()
  const body = await req.json().catch(() => ({}))
  const code = body?.code
  const codeVerifier = body?.codeVerifier
  const redirectUri = body?.redirectUri

  if (!code || !codeVerifier || !redirectUri) {
    return NextResponse.json({ error: 'Missing code/codeVerifier/redirectUri' }, { status: 400 })
  }

  const params = new URLSearchParams({
    grant_type: 'authorization_code',
    client_id: env.TESLA_CLIENT_ID,
    client_secret: env.TESLA_CLIENT_SECRET,
    code,
    code_verifier: codeVerifier,
    redirect_uri: redirectUri,
    audience: env.TESLA_AUDIENCE,
  })

  const resp = await fetch(env.TESLA_TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  })

  const payload = await resp.json().catch(() => ({}))
  if (!resp.ok) {
    return NextResponse.json(
      { error: payload?.error_description || payload?.error || 'Token exchange failed', detail: payload },
      { status: resp.status }
    )
  }

  return NextResponse.json(payload)
}
