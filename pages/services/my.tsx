import { useEffect, useState } from 'react'

export default function MyRequests() {
  const [requests, setRequests] = useState<any[]>([])

  async function load() {
    const res = await fetch('/api/services')
    if (res.ok) {
      const json = await res.json()
      setRequests(json)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">My Service Requests</h1>
      {requests.length === 0 ? <div className="text-gray-400">No requests yet.</div> : (
        <div className="grid gap-4">
          {requests.map(r => (
            <div key={r.id} className="bg-gray-900 p-4 rounded">
              <div className="font-semibold">{r.title} — <span className="text-sm text-gray-400">{r.type}</span></div>
              <div className="text-sm text-gray-400">Status: {r.status}</div>
              <div className="mt-2">{r.description}</div>
              {r.attachments?.length > 0 && (
                <div className="mt-2">
                  <div className="text-sm text-gray-400">Attachments:</div>
                  <div className="flex gap-2 mt-1">
                    {r.attachments.map((a: any) => <a key={a.id} href={a.url} target="_blank" rel="noreferrer" className="text-accent">{a.filename}</a>)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
