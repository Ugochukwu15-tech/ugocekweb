import { NextApiRequest, NextApiResponse } from 'next'
import { chatCompletion } from '../../../lib/openai'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { prompt } = req.body
  if (!prompt) return res.status(400).json({ error: 'Missing prompt' })

  const system = { role: 'system', content: 'You are an expert design strategist. Produce a clear, structured creative brief with deliverables, color palette, mood, typography suggestions, and copy ideas.' }
  const user = { role: 'user', content: prompt }
  const resp = await chatCompletion([system, user])
  const text = resp.choices?.[0]?.message?.content || ''
  res.json({ text })
}
