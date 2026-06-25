import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function EditProduct() {
  const router = useRouter()
  const { id } = router.query
  const [form, setForm] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!id) return
    fetch(`/api/admin/products/${id}`).then((r) => r.json()).then((p) => setForm(p))
  }, [id])

  async function submit(e: any) {
    e.preventDefault()
    setLoading(true)
    await fetch(`/api/admin/products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    setLoading(false)
    router.push('/admin/products')
  }

  if (!form) return <div className="container py-12">Loading...</div>

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">Edit product</h1>
      <form onSubmit={submit} className="grid gap-4 max-w-lg">
        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded bg-gray-800 px-3 py-2" />
        <input placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="rounded bg-gray-800 px-3 py-2" />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="rounded bg-gray-800 px-3 py-2" />
        <input type="number" placeholder="Price (cents)" value={form.priceCents} onChange={(e) => setForm({ ...form, priceCents: Number(e.target.value) })} className="rounded bg-gray-800 px-3 py-2" />
        <input type="number" placeholder="Inventory" value={form.inventory} onChange={(e) => setForm({ ...form, inventory: Number(e.target.value) })} className="rounded bg-gray-800 px-3 py-2" />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-accent text-black rounded">{loading ? 'Saving...' : 'Save'}</button>
          <button type="button" onClick={() => router.push('/admin/products')} className="px-4 py-2 bg-gray-700 rounded">Cancel</button>
        </div>
      </form>
    </div>
  )
}
