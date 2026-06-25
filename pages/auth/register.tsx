import { useState } from 'react'
import axios from 'axios'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/router'

export default function Register() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleSubmit(e: any) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const form = new FormData(e.target)
    try {
      await axios.post('/api/auth/register', {
        email: form.get('email'),
        name: form.get('name'),
        password: form.get('password')
      })
      // auto sign in
      await signIn('credentials', { redirect: false, email: form.get('email'), password: form.get('password') })
      router.push('/dashboard')
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
        {error && <div className="mb-2 text-sm text-red-400">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm text-gray-300">Full name</span>
            <input name="name" required className="mt-1 block w-full rounded bg-gray-800 px-3 py-2" />
          </label>
          <label className="block">
            <span className="text-sm text-gray-300">Email</span>
            <input name="email" type="email" required className="mt-1 block w-full rounded bg-gray-800 px-3 py-2" />
          </label>
          <label className="block">
            <span className="text-sm text-gray-300">Password</span>
            <input name="password" type="password" required className="mt-1 block w-full rounded bg-gray-800 px-3 py-2" />
          </label>
          <button type="submit" className="w-full px-4 py-2 bg-accent text-black rounded">{loading ? 'Creating...' : 'Create account'}</button>
        </form>
      </div>
    </div>
  )
}
