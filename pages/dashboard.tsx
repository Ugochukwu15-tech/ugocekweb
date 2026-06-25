import { getSession, signOut } from 'next-auth/react'
import { GetServerSideProps } from 'next'

export default function Dashboard({ user }: { user: any }) {
  return (
    <div className="min-h-screen container py-12">
      <div className="bg-gray-900 p-8 rounded">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <p className="mb-4">Welcome, {user?.name || user?.email}</p>
        <button onClick={() => signOut()} className="px-4 py-2 bg-red-600 rounded">Sign out</button>
      </div>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context)
  if (!session) {
    return { redirect: { destination: '/auth/signin', permanent: false } }
  }
  return { props: { user: session.user } }
}
