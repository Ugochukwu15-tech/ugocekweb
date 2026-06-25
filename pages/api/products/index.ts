import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).end()

  const { search, brand, minPrice, maxPrice, page = '1', limit = '12' } = req.query
  const pageNum = parseInt(page as string, 10) || 1
  const perPage = parseInt(limit as string, 10) || 12

  const where: any = {}
  if (search) {
    where.OR = [
      { title: { contains: String(search), mode: 'insensitive' } },
      { description: { contains: String(search), mode: 'insensitive' } }
    ]
  }
  if (brand) where.brand = String(brand)
  if (minPrice || maxPrice) {
    where.priceCents = {}
    if (minPrice) where.priceCents.gte = Math.floor(Number(minPrice) * 100)
    if (maxPrice) where.priceCents.lte = Math.floor(Number(maxPrice) * 100)
  }

  const products = await prisma.product.findMany({
    where,
    skip: (pageNum - 1) * perPage,
    take: perPage,
    orderBy: { createdAt: 'desc' }
  })

  const total = await prisma.product.count({ where })

  res.json({ data: products, meta: { total, page: pageNum, perPage } })
}
