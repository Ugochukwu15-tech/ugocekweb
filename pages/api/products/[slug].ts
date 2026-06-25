import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query
  if (!slug) return res.status(400).end()

  if (req.method === 'GET') {
    const product = await prisma.product.findUnique({ where: { slug: String(slug) } })
    if (!product) return res.status(404).json({ error: 'Not found' })
    return res.json(product)
  }

  // For now, only GET is implemented. Admin CRUD will be added later.
  res.status(405).end()
}
