import { NextApiRequest, NextApiResponse } from 'next'
import { createEmbedding } from '../../../lib/openai'
import prisma from '../../../lib/prisma'

function cosine(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0
  for (let i=0;i<a.length;i++) { dot += a[i]*b[i]; na += a[i]*a[i]; nb += b[i]*b[i] }
  return dot/ (Math.sqrt(na)*Math.sqrt(nb) || 1)
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { productId } = req.query
  if (!productId) return res.status(400).json({ error: 'productId required' })
  const targetEmbedding = await prisma.productEmbedding.findUnique({ where: { productId: String(productId) } })
  if (!targetEmbedding) return res.status(400).json({ error: 'No embedding for product' })

  const others = await prisma.productEmbedding.findMany({ where: { productId: { not: String(productId) } }, include: { product: true } })
  const scored = others.map((o: any) => ({ score: cosine(targetEmbedding.vector as number[], o.vector as number[]), product: o.product }))
  scored.sort((a: any, b: any) => b.score - a.score)
  res.json({ recommendations: scored.slice(0,6).map((s: any) => s.product) })
}
