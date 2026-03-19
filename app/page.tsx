import Header from './components/Header'
import Sidebar from './components/Sidebar'
import TodoList from './components/TodoList'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const { userId } = await auth()

  if (!userId) {
    redirect('/sign-in')
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#f8fafc_0%,_#eef2ff_38%,_#f8fafc_100%)] px-4 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto max-w-7xl">
        <Header />

        <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
          <Sidebar />
          <TodoList />
        </div>
      </div>
    </main>
  )
}
