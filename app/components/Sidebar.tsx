import { Calendar, CheckCircle2, ClipboardList, Inbox } from 'lucide-react'
import { cn } from '@/lib/utils'

const menuItems = [
  { icon: Inbox, label: 'All Tasks', count: 12, active: true },
  { icon: Calendar, label: 'Today', count: 4, active: false },
  { icon: ClipboardList, label: 'Upcoming', count: 5, active: false },
  { icon: CheckCircle2, label: 'Completed', count: 3, active: false },
]

export default function Sidebar() {
  return (
    <aside className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur lg:sticky lg:top-6 lg:h-fit">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Views
        </p>
      </div>

      <nav className="space-y-1.5">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={cn(
              'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
              item.active
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100'
            )}
          >
            <span className="flex items-center gap-3">
              <item.icon className="h-4 w-4" />
              {item.label}
            </span>
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-xs',
                item.active ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
              )}
            >
              {item.count}
            </span>
          </a>
        ))}
      </nav>

      <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-3">
        <p className="text-sm font-medium text-slate-800">Focus time</p>
        <p className="mt-1 text-xs text-slate-500">2 tasks are due in the next 4 hours.</p>
      </div>
    </aside>
  )
}
