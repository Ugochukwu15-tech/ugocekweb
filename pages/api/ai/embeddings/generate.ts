import { NextApiRequest, NextApiResponse } from 'next'
import { createEmbedding } from '../../../../lib/openai'
import prisma from '../../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const products = await prisma.product.findMany()
  for (const p of products) {
    const text = `${p.title}. ${p.description}`
    const vector = await createEmbedding(text)
    const existing = await prisma.productEmbedding.findUnique({ where: { productId: p.id } })
    if (existing) {
      await prisma.productEmbedding.update({ where: { productId: p.id }, data: { vector } })
    } else {
      await prisma.productEmbedding.create({ data: { productId: p.id, vector } })
    }
  }

  res.json({ status: 'ok', count: products.length })
}
