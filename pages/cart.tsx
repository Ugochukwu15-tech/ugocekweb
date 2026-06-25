import { useCart } from '../components/CartContext'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'

export default function CartPage() {
  const { items, removeFromCart, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const { data: session } = useSession()
  const router = useRouter()

  const subtotal = items.reduce((s: any, it: any) => s + (it.product?.priceCents || 0) * it.quantity, 0)

  async function checkout() {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items })
      })
      const json = await res.json()
      if (json.url) {
        // redirect to Stripe Checkout
        window.location.href = json.url
      } else {
        alert('Checkout failed')
      }
    } catch (e) {
      console.error(e)
      alert('Checkout error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">Cart</h1>
      {items.length === 0 ? (
        <div className="text-gray-400">Your cart is empty.</div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {items.map((it: any) => (
            <div key={it.productId} className="flex items-center justify-between bg-gray-900 p-4 rounded">
              <div>
                <div className="font-semibold">{it.product?.title}</div>
                <div className="text-sm text-gray-400">Qty: {it.quantity}</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="font-bold">${((it.product?.priceCents || 0) * it.quantity / 100).toFixed(2)}</div>
                <button onClick={() => removeFromCart(it.productId)} className="text-red-400">Remove</button>
              </div>
            </div>
          ))}

          <div className="mt-4 p-4 bg-gray-900 rounded flex items-center justify-between">
            <div className="text-gray-300">Subtotal</div>
            <div className="font-bold">${(subtotal/100).toFixed(2)}</div>
          </div>

          <div className="flex gap-4 mt-4">
            <button onClick={() => clearCart()} className="px-4 py-2 bg-gray-700 rounded">Clear</button>
            <button onClick={checkout} disabled={loading} className="px-4 py-2 bg-accent text-black rounded">{loading ? 'Please wait...' : 'Checkout'}</button>
          </div>
        </div>
      )}
    </div>
  )
}
