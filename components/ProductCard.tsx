import Link from 'next/link'

export default function ProductCard({ product }: any) {
  const price = (product.priceCents / 100).toFixed(2)
  return (
    <div className="bg-gray-900 rounded overflow-hidden shadow hover:shadow-lg transition">
      <div className="h-48 bg-gray-800 flex items-center justify-center">
        {product.images && product.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.images[0]} alt={product.title} className="object-contain h-48" />
        ) : (
          <div className="text-gray-500">No image</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{product.title}</h3>
        <div className="text-sm text-gray-400 mb-2">{product.brand}</div>
        <div className="flex items-center justify-between">
          <div className="font-bold">${price}</div>
          <Link href={`/shop/${product.slug}`} className="text-sm text-accent">View</Link>
        </div>
      </div>
    </div>
  )
}
