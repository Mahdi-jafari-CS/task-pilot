'use client'

import { useState } from 'react'
import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import TaskItem from './TaskItem'

type Filter = 'all' | 'today' | 'upcoming' | 'completed'

interface Todo {
  id: number
  title: string
  dueDate: string
  category: 'today' | 'upcoming'
  completed: boolean
}

const initialTodos: Todo[] = [
  {
    id: 1,
    title: 'Finalize Q1 roadmap draft',
    dueDate: 'Today, 4:00 PM',
    category: 'today',
    completed: false,
  },
  {
    id: 2,
    title: 'Review onboarding copy for marketing site',
    dueDate: 'Tomorrow, 10:00 AM',
    category: 'upcoming',
    completed: false,
  },
  {
    id: 3,
    title: 'Sync design handoff notes with product',
    dueDate: 'Mar 16, 9:30 AM',
    category: 'upcoming',
    completed: true,
  },
]

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos)
  const [newTask, setNewTask] = useState('')
  const [activeFilter, setActiveFilter] = useState<Filter>('all')

  const remainingCount = todos.filter((todo) => !todo.completed).length

  const handleAddTask = () => {
    const title = newTask.trim()
    if (!title) return

    const nextTask: Todo = {
      id: Date.now(),
      title,
      dueDate: 'Today, 6:00 PM',
      category: 'today',
      completed: false,
    }

    setTodos((prev) => [nextTask, ...prev])
    setNewTask('')
  }

  const handleToggleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    )
  }

  const handleDeleteTask = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) => {
    if (activeFilter === 'completed') return todo.completed
    if (activeFilter === 'today') return todo.category === 'today' && !todo.completed
    if (activeFilter === 'upcoming') return todo.category === 'upcoming' && !todo.completed
    return true
  })

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All Tasks' },
    { key: 'today', label: 'Today' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'completed', label: 'Completed' },
  ]

  return (
    <section className="rounded-2xl border border-white/70 bg-white/90 p-5 shadow-sm backdrop-blur sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">My Tasks</h2>
          <p className="mt-1 text-sm text-slate-500">{remainingCount} tasks remaining</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter.key}
              variant={activeFilter === filter.key ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(filter.key)}
              className={activeFilter === filter.key ? 'bg-slate-900 text-white hover:bg-slate-800' : ''}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3 sm:flex-row sm:p-4">
        <Input
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Add a new task..."
          className="h-11 bg-white"
        />
        <Button
          onClick={handleAddTask}
          className="h-11 px-5 bg-slate-900 text-white hover:bg-slate-800"
        >
          Add
        </Button>
      </div>

      <div className="mt-5">
        {filteredTodos.length > 0 ? (
          <ul className="space-y-3">
            {filteredTodos.map((todo) => (
              <TaskItem
                key={todo.id}
                title={todo.title}
                dueDate={todo.dueDate}
                completed={todo.completed}
                onToggle={() => handleToggleComplete(todo.id)}
                onDelete={() => handleDeleteTask(todo.id)}
              />
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xs">
              <SearchX className="h-5 w-5 text-slate-500" />
            </div>
            <p className="mt-4 text-base font-medium text-slate-800">No tasks here yet</p>
            <p className="mt-1 text-sm text-slate-500">
              Add a new task above or switch filters to view your current items.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
