import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useCart } from '../../components/CartContext'

export default function ProductDetail() {
  const router = useRouter()
  const { slug } = router.query
  const [product, setProduct] = useState<any>(null)

  useEffect(() => {
    if (!slug) return
    fetch(`/api/products/${slug}`).then((r) => r.json()).then(setProduct)
  }, [slug])

  if (!product) return <div className="container py-12">Loading...</div>

  const price = (product.priceCents / 100).toFixed(2)

  const { addToCart } = useCart() || { addToCart: () => {} }

  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-800 p-4 rounded">
          {product.images?.[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.images[0]} alt={product.title} className="w-full object-contain" />
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">No image</div>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <div className="text-gray-400 mb-4">{product.brand}</div>
          <div className="text-xl font-semibold mb-4">${price}</div>
          <p className="text-gray-300 mb-4">{product.description}</p>
          <button onClick={() => addToCart(product, 1)} className="px-4 py-2 bg-accent text-black rounded">Add to cart</button>
        </div>
      </div>
    </div>
  )
}
