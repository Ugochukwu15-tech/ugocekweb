import { useState } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'

export default function ServiceRequestForm() {
  const router = useRouter()
  const { type } = router.query
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [budget, setBudget] = useState('')
  const [deadline, setDeadline] = useState('')
  const [files, setFiles] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  async function handleFile(e: any) {
    const f = e.target.files[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = async () => {
      const base64 = reader.result as string
      const res = await axios.post('/api/upload', { file: base64, filename: f.name })
      setFiles((prev) => [...prev, res.data.file])
    }
    reader.readAsDataURL(f)
  }

  async function submit(e: any) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post('/api/services', { title, description, type: type || 'custom', budgetCents: budget ? Math.floor(Number(budget) * 100) : undefined, deadline, attachments: files })
      router.push('/services/my')
    } catch (err) {
      alert('Error creating request')
    } finally { setLoading(false) }
  }

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">Service Request</h1>
      <form onSubmit={submit} className="grid gap-4 max-w-2xl">
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="rounded bg-gray-800 px-3 py-2" />
        <textarea placeholder="Brief" value={description} onChange={e => setDescription(e.target.value)} className="rounded bg-gray-800 px-3 py-2" />
        <div className="flex gap-2">
          <input placeholder="Budget (e.g. 49.99)" value={budget} onChange={e => setBudget(e.target.value)} className="rounded bg-gray-800 px-3 py-2" />
          <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="rounded bg-gray-800 px-3 py-2" />
        </div>
        <div>
          <label className="block mb-2">Attach reference files</label>
          <input type="file" onChange={handleFile} />
          <div className="mt-2 text-sm text-gray-400">{files.length} files uploaded</div>
        </div>

        <button type="submit" className="px-4 py-2 bg-accent text-black rounded">{loading ? 'Submitting...' : 'Submit Request'}</button>
      </form>
    </div>
  )
}
