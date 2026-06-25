import { NextApiRequest, NextApiResponse } from 'next'
import Stripe from 'stripe'
import prisma from '../../lib/prisma'
import { getSession } from 'next-auth/react'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2022-11-15' })

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const session = await getSession({ req })
  const body = req.body
  const items = body.items || []
  if (!items.length) return res.status(400).json({ error: 'No items' })

  // Fetch product details to validate price
  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = []
  const metadataItems: any[] = []
  let totalCents = 0

  for (const it of items) {
    const prod = await prisma.product.findUnique({ where: { id: it.productId } })
    if (!prod) return res.status(400).json({ error: 'Invalid product' })
    line_items.push({
      price_data: {
        currency: prod.currency || 'usd',
        unit_amount: prod.priceCents,
        product_data: { name: prod.title, images: prod.images }
      },
      quantity: it.quantity
    })
    metadataItems.push({ productId: prod.id, quantity: it.quantity })
    totalCents += prod.priceCents * it.quantity
  }

  const success_url = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/dashboard?session_id={CHECKOUT_SESSION_ID}`
  const cancel_url = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/cart`

  const checkoutSession = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items,
    success_url,
    cancel_url,
    metadata: { userId: session?.user?.id || '', items: JSON.stringify(metadataItems) }
  })

  return res.json({ id: checkoutSession.id, url: checkoutSession.url })
}
