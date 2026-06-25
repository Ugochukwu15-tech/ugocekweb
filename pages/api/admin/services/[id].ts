import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../../lib/prisma'
import { getSession } from 'next-auth/react'
import sendMail from '../../../../lib/mailer'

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
    const sr = await prisma.serviceRequest.findUnique({ where: { id }, include: { attachments: true, user: true } })
    if (!sr) return res.status(404).end()
    return res.json(sr)
  }

  if (req.method === 'PUT') {
    const { status, adminNote, attachFileId } = req.body

    const prev = await prisma.serviceRequest.findUnique({ where: { id }, include: { user: true } })

    const data: any = {}
    if (status) data.status = status
    if (adminNote) data.description = { append: '\n\n[Admin Note] ' + adminNote }

    const updated = await prisma.serviceRequest.update({ where: { id }, data })

    if (attachFileId) {
      await prisma.file.update({ where: { id: attachFileId }, data: { serviceRequestId: id } })
    }

    // notify user if status changed
    try {
      if (prev && prev.user && prev.status !== updated.status) {
        const userEmail = prev.user.email
        const siteUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'
        await sendMail({
          to: userEmail,
          subject: `UGOCEK — Your request status: ${updated.status}`,
          html: `<p>Hi,</p><p>Your service request <strong>${updated.title}</strong> status changed to <strong>${updated.status}</strong>.</p><p>View: <a href="${siteUrl}/services/my">${siteUrl}/services/my</a></p>`
        })
      }
    } catch (err) { console.error('Failed sending status email', err) }

    return res.json(updated)
  }

  res.status(405).end()
}
