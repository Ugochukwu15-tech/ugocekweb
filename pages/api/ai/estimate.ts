import { NextApiRequest, NextApiResponse } from 'next'
import { chatCompletion } from '../../../lib/openai'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { scope } = req.body
  if (!scope) return res.status(400).json({ error: 'Missing scope' })

  const system = { role: 'system', content: 'You are an experienced web developer and estimator. Given a project scope, provide a price estimate in USD and a brief breakdown of tasks and time.' }
  const user = { role: 'user', content: `Estimate price for: ${scope}. Provide min/max ranges and assumptions.` }
  const resp = await chatCompletion([system, user])
  const text = resp.choices?.[0]?.message?.content || ''
  res.json({ text })
}
