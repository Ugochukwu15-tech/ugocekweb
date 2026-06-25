import { useEffect, useState } from 'react'
import ProductCard from '../../components/ProductCard'
import FilterBar from '../../components/FilterBar'

export default function Shop() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [meta, setMeta] = useState<any>(null)

  async function load(filters: any = {}) {
    setLoading(true)
    const params = new URLSearchParams()
    if (filters.search) params.set('search', filters.search)
    if (filters.brand) params.set('brand', filters.brand)
    const res = await fetch(`/api/products?${params.toString()}`)
    const json = await res.json()
    setProducts(json.data)
    setMeta(json.meta)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">Shop</h1>
      <FilterBar onFilter={load} />

      {loading && <div className="text-gray-400">Loading...</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      {meta && <div className="mt-6 text-sm text-gray-400">Showing {products.length} of {meta.total} products</div>}
    </div>
  )
}
