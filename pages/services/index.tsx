import Link from 'next/link'

export default function Services() {
  return (
    <div className="container py-12">
      <h1 className="text-2xl font-bold mb-4">Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-900 p-6 rounded">
          <h2 className="font-semibold mb-2">Graphic Design</h2>
          <p className="text-gray-400 mb-4">Custom logos, brand identity, social assets.</p>
          <Link href="/services/request?type=graphic" className="px-4 py-2 bg-accent text-black rounded">Request</Link>
        </div>
        <div className="bg-gray-900 p-6 rounded">
          <h2 className="font-semibold mb-2">Document Formatting</h2>
          <p className="text-gray-400 mb-4">Formatting, typesetting, PDFs.</p>
          <Link href="/services/request?type=document" className="px-4 py-2 bg-accent text-black rounded">Request</Link>
        </div>
        <div className="bg-gray-900 p-6 rounded">
          <h2 className="font-semibold mb-2">Web Development</h2>
          <p className="text-gray-400 mb-4">Custom websites, e-commerce, integrations.</p>
          <Link href="/services/request?type=web" className="px-4 py-2 bg-accent text-black rounded">Request</Link>
        </div>
      </div>
    </div>
  )
}
