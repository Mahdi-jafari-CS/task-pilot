import { CheckCircle, Trash2, Clock, User } from 'lucide-react'

interface TodoCardProps {
  description: string
  dueDate: string
  createdBy: string
  onComplete?: () => void
  onDelete?: () => void
}

export default function TodoCard({
  description,
  dueDate,
  createdBy,
  onComplete,
  onDelete,
}: TodoCardProps) {
  const isToday = dueDate === 'Today'

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <h3 className="font-medium text-gray-900 mb-3">{description}</h3>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="h-4 w-4 text-gray-400" />
          <span>
            Due date:{' '}
            <span className={isToday ? 'text-orange-500 font-medium' : ''}>
              {dueDate}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <User className="h-4 w-4 text-gray-400" />
          <span>Created by: {createdBy}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onComplete}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors"
        >
          <CheckCircle className="h-4 w-4" />
          Mark as complete
        </button>
        <button
          onClick={onDelete}
          className="flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </button>
      </div>
    </div>
  )
}
