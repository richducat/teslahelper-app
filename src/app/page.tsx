import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>TeslaHelper App</h1>
      <p>Connect your Tesla account to unlock a better dashboard, alerts, and automations.</p>
      <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
        <Link href="/auth/start">Sign in with Tesla</Link>
        <Link href="/dashboard">Dashboard</Link>
      </div>
      <p style={{ marginTop: 24, fontSize: 12, opacity: 0.8 }}>
        Note: This app uses Tesla OAuth and the Fleet API. We never ask for your Tesla password.
      </p>
    </main>
  )
}
