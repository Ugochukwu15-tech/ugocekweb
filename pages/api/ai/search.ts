import { NextApiRequest, NextApiResponse } from 'next'
import { createEmbedding } from '../../../lib/openai'
import prisma from '../../../lib/prisma'

function cosine(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0
  for (let i=0;i<a.length;i++) { dot += a[i]*b[i]; na += a[i]*a[i]; nb += b[i]*b[i] }
  return dot/ (Math.sqrt(na)*Math.sqrt(nb) || 1)
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { q } = req.query
  if (!q) return res.status(400).json({ error: 'q required' })
  const emb = await createEmbedding(String(q))
  const all = await prisma.productEmbedding.findMany({ include: { product: true } })
  const scored = all.map((a: any) => ({ score: cosine(emb as number[], a.vector as number[]), product: a.product }))
  scored.sort((a: any, b: any) => b.score - a.score)
  res.json({ results: scored.slice(0,10).map((s: any) => s.product) })
}
