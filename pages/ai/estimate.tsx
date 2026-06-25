import { useState } from 'react'
import axios from 'axios'

export default function EstimatorPage() {
  const [scope, setScope] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  async function run() {
    setLoading(true)
    try {
      const res = await axios.post('/api/ai/estimate', { scope })
      setResult(res.data.text)
    } catch (err) { setResult('Error') }
    setLoading(false)
  }

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">AI Price Estimator</h1>
      <textarea value={scope} onChange={e=>setScope(e.target.value)} placeholder="Describe project scope" className="w-full bg-gray-800 p-3 rounded mb-2" />
      <button onClick={run} className="px-4 py-2 bg-accent text-black rounded">{loading ? 'Estimating...' : 'Estimate'}</button>
      {result && <div className="mt-4 bg-gray-900 p-4 rounded whitespace-pre-wrap">{result}</div>}
    </div>
  )
}
