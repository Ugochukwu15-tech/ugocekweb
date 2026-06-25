import { useState } from 'react'
import axios from 'axios'

export default function BriefAssistant() {
  const [goal, setGoal] = useState('')
  const [audience, setAudience] = useState('')
  const [style, setStyle] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  async function generate() {
    setLoading(true)
    try {
      const prompt = `Create a detailed creative brief for a graphic design project. Goal: ${goal}. Audience: ${audience}. Style: ${style}. Provide deliverables, color suggestions, mood, and copy ideas.`
      const res = await axios.post('/api/ai/brief', { prompt })
      setResult(res.data.text)
    } catch (err) { setResult('Error generating brief') }
    setLoading(false)
  }

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">AI Design Brief Assistant</h1>
      <div className="grid gap-4 max-w-2xl">
        <input placeholder="Project goal" value={goal} onChange={e=>setGoal(e.target.value)} className="rounded bg-gray-800 px-3 py-2" />
        <input placeholder="Audience" value={audience} onChange={e=>setAudience(e.target.value)} className="rounded bg-gray-800 px-3 py-2" />
        <input placeholder="Desired style/notes" value={style} onChange={e=>setStyle(e.target.value)} className="rounded bg-gray-800 px-3 py-2" />
        <button onClick={generate} className="px-4 py-2 bg-accent text-black rounded">{loading ? 'Generating...' : 'Generate Brief'}</button>
        {result && <div className="mt-4 whitespace-pre-wrap bg-gray-900 p-4 rounded">{result}</div>}
      </div>
    </div>
  )
}
