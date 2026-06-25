import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'

export default function AdminServiceDetail() {
  const router = useRouter()
  const { id } = router.query
  const [sr, setSr] = useState<any>(null)
  const [status, setStatus] = useState('')
  const [adminNote, setAdminNote] = useState('')
  const [uploading, setUploading] = useState(false)

  async function load() {
    if (!id) return
    const res = await fetch(`/api/admin/services/${id}`)
    if (res.ok) setSr(await res.json())
  }

  useEffect(() => { load() }, [id])

  async function save() {
    await fetch(`/api/admin/services/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status, adminNote }) })
    load()
  }

  async function handleFile(e: any) {
    const f = e.target.files[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = async () => {
      setUploading(true)
      try {
        const base64 = reader.result as string
        const up = await axios.post('/api/upload', { file: base64, filename: f.name })
        const fileId = up.data.file.id
        await fetch(`/api/admin/services/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ attachFileId: fileId }) })
        await load()
      } catch (err) {
        console.error(err)
        alert('Upload failed')
      } finally { setUploading(false) }
    }
    reader.readAsDataURL(f)
  }

  if (!sr) return <div className="container py-12">Loading...</div>

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold">{sr.title}</h1>
      <div className="text-sm text-gray-400">{sr.user?.email} — {sr.type}</div>
      <div className="mt-4">{sr.description}</div>

      <div className="mt-4">
        <label className="block text-sm text-gray-300">Status</label>
        <select value={status || sr.status} onChange={(e) => setStatus(e.target.value)} className="mt-1 bg-gray-800 rounded px-2 py-1">
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="REVIEW">Review</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      <div className="mt-2">
        <label className="block text-sm text-gray-300">Admin note</label>
        <textarea value={adminNote} onChange={(e) => setAdminNote(e.target.value)} className="mt-1 bg-gray-800 rounded px-3 py-2 w-full" />
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={save} className="px-4 py-2 bg-accent text-black rounded">Save</button>
        <input type="file" onChange={handleFile} />
        {uploading && <div className="text-sm text-gray-400">Uploading...</div>}
      </div>

      {sr.attachments?.length > 0 && (
        <div className="mt-4">
          <div className="text-sm text-gray-300">Attachments</div>
          <div className="flex gap-2 mt-2">
            {sr.attachments.map((a: any) => <a key={a.id} href={a.url} target="_blank" rel="noreferrer" className="text-accent">{a.filename}</a>)}
          </div>
        </div>
      )}
    </div>
  )
}
