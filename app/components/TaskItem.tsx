import { CalendarDays, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TaskItemProps {
  title: string
  dueDate: string
  completed: boolean
  onToggle: () => void
  onDelete: () => void
}

export default function TaskItem({
  title,
  dueDate,
  completed,
  onToggle,
  onDelete,
}: TaskItemProps) {
  return (
    <li className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs transition hover:shadow-sm sm:px-5">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={completed}
          onChange={onToggle}
          aria-label={`Mark ${title} as complete`}
          className="mt-1 h-4 w-4 rounded border-slate-300 accent-slate-900"
        />

        <div className="min-w-0 flex-1">
          <p
            className={cn(
              'text-sm font-medium text-slate-900 sm:text-base',
              completed && 'text-slate-400 line-through'
            )}
          >
            {title}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <CalendarDays className="h-3.5 w-3.5" />
            Due {dueDate}
          </p>
        </div>

        <Button
          variant="ghost"
          size="icon-sm"
          className="text-slate-400 hover:text-rose-500"
          onClick={onDelete}
          aria-label={`Delete ${title}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </li>
  )
}
