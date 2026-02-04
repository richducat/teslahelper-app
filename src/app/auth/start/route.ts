import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { env, assertEnv } from '@/lib/env'
import { randomString, sha256Base64Url } from '@/lib/pkce'

export async function GET() {
  assertEnv()

  const state = randomString(24)
  const codeVerifier = randomString(48)
  const codeChallenge = sha256Base64Url(codeVerifier)

  const redirectUri = `${env.APP_BASE_URL}/auth/callback`

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: env.TESLA_CLIENT_ID,
    redirect_uri: redirectUri,
    scope: 'openid offline_access vehicle_device_data vehicle_cmds vehicle_charging_cmds',
    audience: env.TESLA_AUDIENCE,
    state,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
  })

  const c = await cookies()
  c.set('th_oauth_state', state, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 600 })
  c.set('th_code_verifier', codeVerifier, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 600 })

  return NextResponse.redirect(`${env.TESLA_AUTHORIZE_ENDPOINT}?${params.toString()}`)
}
