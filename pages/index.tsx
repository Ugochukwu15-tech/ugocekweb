import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="container text-center py-24">
        <h1 className="text-4xl font-bold mb-4">UGOCEK DIGITAL SERVICES & TECH STORE</h1>
        <p className="text-lg text-gray-300 mb-8">Premium design, web development & tech gadgets — coming soon.</p>
        <div className="flex justify-center gap-4">
          <Link href="/shop" className="px-6 py-3 rounded-md bg-accent text-black font-semibold">Shop</Link>
          <Link href="/services" className="px-6 py-3 rounded-md border border-gray-700 text-gray-200">Services</Link>
        </div>
      </div>
    </main>
  )
}
