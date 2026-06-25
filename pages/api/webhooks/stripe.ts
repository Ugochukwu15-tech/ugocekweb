import { NextApiRequest, NextApiResponse } from 'next'
import { buffer } from 'micro'
import Stripe from 'stripe'
import prisma from '../../../lib/prisma'

export const config = { api: { bodyParser: false } }

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2022-11-15' })

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const sig = req.headers['stripe-signature'] as string
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || ''
  const buf = await buffer(req)
  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(buf.toString(), sig, webhookSecret)
  } catch (err: any) {
    console.error('Webhook signature verification failed.', err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    try {
      const items = session.metadata?.items ? JSON.parse(session.metadata.items) : []
      const userId = session.metadata?.userId || null
      const total = session.amount_total || 0

      const order = await prisma.order.create({
        data: {
          userId: userId || undefined,
          totalCents: typeof total === 'number' ? total : Number(total),
          currency: (session.currency || 'usd').toUpperCase(),
          status: 'PAID',
          stripeSessionId: session.id
        }
      })

      for (const it of items) {
        const prod = await prisma.product.findUnique({ where: { id: it.productId } })
        if (!prod) continue
        await prisma.orderItem.create({ data: { orderId: order.id, productId: prod.id, quantity: Number(it.quantity), unitPrice: prod.priceCents } })
      }

      console.log('Created order from webhook', order.id)
    } catch (err) {
      console.error('Error handling checkout.session.completed', err)
    }
  }

  res.json({ received: true })
}
