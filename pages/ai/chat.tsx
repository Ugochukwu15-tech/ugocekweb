import { useState } from 'react'
import axios from 'axios'

export default function ChatPage() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  async function send() {
    if (!input) return
    const newMsg = { role: 'user', content: input }
    setMessages((m)=>[...m, newMsg])
    setInput('')
    setLoading(true)
    try {
      const res = await axios.post('/api/ai/chat', { messages: [...messages, newMsg] })
      setMessages((m)=>[...m, { role: 'assistant', content: res.data.text }])
    } catch (err) { setMessages((m)=>[...m, { role: 'assistant', content: 'Error contacting AI' }]) }
    setLoading(false)
  }

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">AI Chatbot</h1>
      <div className="bg-gray-900 p-4 rounded mb-4">
        {messages.map((m,i)=>(<div key={i} className={m.role==='user'?'text-right':'text-left'}><div className="inline-block bg-gray-800 p-2 rounded m-1">{m.content}</div></div>))}
      </div>
      <div className="flex gap-2">
        <input className="flex-1 rounded bg-gray-800 px-3 py-2" value={input} onChange={(e)=>setInput(e.target.value)} />
        <button onClick={send} className="px-4 py-2 bg-accent text-black rounded">{loading?'...':'Send'}</button>
      </div>
    </div>
  )
}
