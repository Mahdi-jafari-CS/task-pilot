import { Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { UserButton } from '@clerk/nextjs'

export default function Header() {
  return (
    <header className="rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-sm backdrop-blur sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold tracking-tight text-slate-950">Task Pilot</h1>
          <nav className="hidden items-center gap-1 text-sm md:flex">
            <Button variant="ghost" className="text-slate-700">
              Dashboard
            </Button>
            <Button variant="ghost" className="bg-slate-100 text-slate-900">
              Tasks
            </Button>
            <Button variant="ghost" className="text-slate-700">
              Settings
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500" />
          </button>
          <UserButton />
        </div>
      </div>
    </header>
  )
}
