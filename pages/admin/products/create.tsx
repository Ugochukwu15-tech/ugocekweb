import { useState } from 'react'
import { useRouter } from 'next/router'

export default function CreateProduct() {
  const [form, setForm] = useState({ title: '', slug: '', description: '', priceCents: 0, brand: '', inventory: 0 })
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e: any) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/admin/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    if (res.ok) router.push('/admin/products')
    else alert('Error')
    setLoading(false)
  }

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">Create product</h1>
      <form onSubmit={submit} className="grid gap-4 max-w-lg">
        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded bg-gray-800 px-3 py-2" />
        <input placeholder="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="rounded bg-gray-800 px-3 py-2" />
        <input placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="rounded bg-gray-800 px-3 py-2" />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="rounded bg-gray-800 px-3 py-2" />
        <input type="number" placeholder="Price (cents)" value={form.priceCents} onChange={(e) => setForm({ ...form, priceCents: Number(e.target.value) })} className="rounded bg-gray-800 px-3 py-2" />
        <input type="number" placeholder="Inventory" value={form.inventory} onChange={(e) => setForm({ ...form, inventory: Number(e.target.value) })} className="rounded bg-gray-800 px-3 py-2" />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-accent text-black rounded">{loading ? 'Creating...' : 'Create'}</button>
          <button type="button" onClick={() => router.push('/admin/products')} className="px-4 py-2 bg-gray-700 rounded">Cancel</button>
        </div>
      </form>
    </div>
  )
}
