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
    const requests = await prisma.serviceRequest.findMany({ orderBy: { createdAt: 'desc' }, include: { attachments: true, user: true } })
    return res.json(requests)
  }

  res.status(405).end()
}
