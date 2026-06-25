import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AdminServices() {
  const [requests, setRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const res = await fetch('/api/admin/services')
    if (res.status === 403) {
      setRequests([])
      setLoading(false)
      return
    }
    const json = await res.json()
    setRequests(json)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">Service Requests</h1>
      {loading ? <div className="text-gray-400">Loading...</div> : (
        <div className="grid gap-4">
          {requests.map(r => (
            <div key={r.id} className="bg-gray-900 p-4 rounded">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{r.title}</div>
                  <div className="text-sm text-gray-400">{r.user?.email} — {r.type}</div>
                </div>
                <div className="text-sm text-gray-300">{r.status}</div>
              </div>
              <div className="mt-2">{r.description}</div>
              <div className="mt-2 flex gap-2">
                <Link href={`/admin/services/${r.id}`} className="px-3 py-1 bg-gray-700 rounded">Open</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
