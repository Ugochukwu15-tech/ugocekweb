import { useState } from 'react'

export default function FilterBar({ onFilter }: any) {
  const [search, setSearch] = useState('')
  const [brand, setBrand] = useState('')

  function submit(e: any) {
    e.preventDefault()
    onFilter({ search, brand })
  }

  return (
    <form onSubmit={submit} className="p-4 bg-gray-900 rounded mb-4">
      <div className="flex gap-2">
        <input placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 rounded bg-gray-800 px-3 py-2" />
        <input placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="w-40 rounded bg-gray-800 px-3 py-2" />
        <button className="px-4 py-2 bg-accent text-black rounded">Apply</button>
      </div>
    </form>
  )
}
