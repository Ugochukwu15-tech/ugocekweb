import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const res = await fetch('/api/admin/products')
    if (res.status === 403) {
      setProducts([])
      setLoading(false)
      return
    }
    const json = await res.json()
    setProducts(json)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  return (
    <div className="container py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link href="/admin/products/create" className="px-4 py-2 bg-accent text-black rounded">Create product</Link>
      </div>

      {loading ? <div className="text-gray-400">Loading...</div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p.id} className="bg-gray-900 p-4 rounded">
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-gray-400">{p.brand} — ${ (p.priceCents/100).toFixed(2) }</div>
              <div className="mt-2 flex gap-2">
                <Link href={`/admin/products/${p.id}/edit`} className="px-3 py-1 bg-gray-700 rounded">Edit</Link>
                <button onClick={async () => { if (!confirm('Delete?')) return; await fetch(`/api/admin/products/${p.id}`, { method: 'DELETE' }); load() }} className="px-3 py-1 bg-red-600 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
