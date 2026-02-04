import Link from 'next/link'
import { getSession } from '@/lib/session'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const session = await getSession()
  const hasTesla = !!session?.tesla?.tokens?.access_token

  return (
    <main style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      {!hasTesla ? (
        <>
          <p>You are not connected yet.</p>
          <Link href="/auth/start">Sign in with Tesla</Link>
        </>
      ) : (
        <>
          <p>Connected to Tesla. Next step: show vehicles + battery/charging status.</p>
          <p>(We’ll add /api/tesla/vehicles next.)</p>
        </>
      )}
    </main>
  )
}
