import { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../lib/prisma'
import { getSession } from 'next-auth/react'
import sendMail from '../../../lib/mailer'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getSession({ req })

  if (req.method === 'GET') {
    if (!session?.user?.id) return res.status(403).json({ error: 'Not authorized' })
    const requests = await prisma.serviceRequest.findMany({ where: { userId: session.user.id as string }, orderBy: { createdAt: 'desc' }, include: { attachments: true } })
    return res.json(requests)
  }

  if (req.method === 'POST') {
    if (!session?.user?.id) return res.status(403).json({ error: 'Not authorized' })
    const { title, description, type, budgetCents, deadline, attachments = [] } = req.body

    const sr = await prisma.serviceRequest.create({ data: {
      userId: session.user.id as string,
      title,
      description,
      type,
      budgetCents: budgetCents ? Number(budgetCents) : undefined,
      deadline: deadline ? new Date(deadline) : undefined
    }})

    // attach files
    for (const f of attachments) {
      await prisma.file.update({ where: { id: f.id }, data: { serviceRequestId: sr.id } })
    }
    // send confirmation email to user
    try {
      const userEmail = session.user.email as string
      const siteUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'
      await sendMail({
        to: userEmail,
        subject: 'UGOCEK — Service request received',
        html: `<p>Hi,</p><p>Your service request <strong>${sr.title}</strong> has been received. We'll review it and get back to you.</p><p>View your requests: <a href="${siteUrl}/services/my">${siteUrl}/services/my</a></p>`
      })
    } catch (err) {
      console.error('Failed sending confirmation email', err)
    }

    // notify admin email if configured
    try {
      const adminEmail = process.env.ADMIN_EMAIL
      if (adminEmail) {
        await sendMail({ to: adminEmail, subject: `New service request: ${sr.title}`, html: `<p>New request by ${session.user.email}: <strong>${sr.title}</strong></p><p>Open admin: <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/admin/services">Admin Panel</a></p>` })
      }
    } catch (err) { console.error('Failed sending admin notification', err) }

    return res.status(201).json(sr)
  }

  res.status(405).end()
}
