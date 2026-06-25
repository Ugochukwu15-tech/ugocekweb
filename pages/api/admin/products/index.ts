import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../../lib/prisma'
import { getSession } from 'next-auth/react'

async function isAdmin(req: NextApiRequest) {
  const session = await getSession({ req })
  const userId = (session?.user as any)?.id as string | undefined
  if (!userId) return false
  const user = await prisma.user.findUnique({ where: { id: userId } })
  return user?.role === 'ADMIN'
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const admin = await isAdmin(req)
  if (!admin) return res.status(403).json({ error: 'Forbidden' })

  if (req.method === 'GET') {
    const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
    return res.json(products)
  }

  if (req.method === 'POST') {
    const { title, slug, description, priceCents, currency = 'USD', brand, images = [], specs = {}, inventory = 0 } = req.body
    const product = await prisma.product.create({ data: { title, slug, description, priceCents: Number(priceCents), currency, brand, images, specs, inventory: Number(inventory) } })
    return res.status(201).json(product)
  }

  res.status(405).end()
}
