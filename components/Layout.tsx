import { ReactNode, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'
import { useSession } from 'next-auth/react'

function AdminLink() {
  const { data: session } = useSession()
  if (!session?.user) return null
  // @ts-ignore
  if (session.user.role !== 'ADMIN') return null
  return <a href="/admin/products" className="text-gold">Admin</a>
}

export default function Layout({ children }: { children: ReactNode }) {
  useEffect(() => {
    // default dark
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-4 border-b border-gray-800">
        <div className="container flex items-center justify-between">
          <div className="text-xl font-bold">UGOCEK</div>
          <nav className="flex items-center gap-4">
            <a href="/shop" className="text-gray-200">Shop</a>
            <a href="/services" className="text-gray-200">Services</a>
            {/** show admin link only for admins */}
            <AdminLink />
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <div className="flex-1">{children}</div>

      <footer className="py-8 border-t border-gray-800">
        <div className="container text-center text-sm text-gray-400">© {new Date().getFullYear()} Ugocek Digital Services</div>
      </footer>
    </div>
  )
}
