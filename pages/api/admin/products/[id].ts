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

  const { id } = req.query
  if (!id || typeof id !== 'string') return res.status(400).end()

  if (req.method === 'GET') {
    const product = await prisma.product.findUnique({ where: { id } })
    if (!product) return res.status(404).end()
    return res.json(product)
  }

  if (req.method === 'PUT') {
    const data = req.body
    const updated = await prisma.product.update({ where: { id }, data })
    return res.json(updated)
  }

  if (req.method === 'DELETE') {
    await prisma.product.delete({ where: { id } })
    return res.status(204).end()
  }

  res.status(405).end()
}
