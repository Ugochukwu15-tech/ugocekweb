import nodemailer from 'nodemailer'

const transport = nodemailer.createTransport(process.env.EMAIL_SERVER || '')

export async function sendMail({ to, subject, text, html }: { to: string; subject: string; text?: string; html?: string }) {
  const from = process.env.EMAIL_FROM || 'no-reply@ugocek.test'
  return transport.sendMail({ from, to, subject, text, html })
}

export default sendMail
