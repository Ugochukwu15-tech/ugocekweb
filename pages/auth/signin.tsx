import { getCsrfToken, signIn } from 'next-auth/react'
import { useState } from 'react'
import Link from 'next/link'
import { GetServerSideProps } from 'next'

export default function SignIn({ csrfToken }: { csrfToken: string }) {
  const [loading, setLoading] = useState(false)

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Sign in to UGOCEK</h2>
        <form method="post" action="/api/auth/callback/credentials" className="space-y-4">
          <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
          <label className="block">
            <span className="text-sm text-gray-300">Email</span>
            <input name="email" type="email" required className="mt-1 block w-full rounded bg-gray-800 px-3 py-2" />
          </label>
          <label className="block">
            <span className="text-sm text-gray-300">Password</span>
            <input name="password" type="password" required className="mt-1 block w-full rounded bg-gray-800 px-3 py-2" />
          </label>
          <button type="submit" className="w-full px-4 py-2 bg-accent text-black rounded" onClick={() => setLoading(true)}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="mt-4">
          <button onClick={() => signIn('google')} className="w-full px-4 py-2 bg-gray-700 rounded mb-2">Sign in with Google</button>
          <Link href="/auth/register" className="text-sm text-gray-300">Create an account</Link>
        </div>
      </div>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  return { props: { csrfToken: await getCsrfToken(context) } }
}
