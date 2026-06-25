import { createContext, useContext, useEffect, useState } from 'react'

type CartItem = { productId: string; quantity: number; product?: any }

const CartContext = createContext<any>(null)

export function CartProvider({ children }: any) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    const raw = localStorage.getItem('ugocek_cart')
    if (raw) setItems(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem('ugocek_cart', JSON.stringify(items))
  }, [items])

  function addToCart(product: any, qty = 1) {
    setItems((prev) => {
      const found = prev.find((p) => p.productId === product.id)
      if (found) return prev.map((p) => p.productId === product.id ? { ...p, quantity: p.quantity + qty } : p)
      return [...prev, { productId: product.id, quantity: qty, product }]
    })
  }

  function removeFromCart(productId: string) {
    setItems((prev) => prev.filter((p) => p.productId !== productId))
  }

  function clearCart() { setItems([]) }

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}

export default CartContext
