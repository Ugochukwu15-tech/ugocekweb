import { NextApiRequest, NextApiResponse } from 'next'
import { chatCompletion } from '../../../lib/openai'
import { getSession } from 'next-auth/react'
import prisma from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { messages } = req.body
  if (!messages) return res.status(400).json({ error: 'Missing messages' })

  // Basic: allow chat to access order status if user asks for order id
  const session = await getSession({ req })

  // system prompt to act as support + can fetch order status
  const system = { role: 'system', content: 'You are Ugocek support assistant. Provide concise, helpful answers. If user asks for order status, ask for order id and only return status if user is authenticated.' }
  const all = [system, ...messages]

  const resp = await chatCompletion(all)
  const text = resp.choices?.[0]?.message?.content || ''
  res.json({ text })
}
