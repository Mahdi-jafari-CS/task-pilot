import { cn } from '@/lib/utils'

interface TodoTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export default function TodoTabs({ activeTab, onTabChange }: TodoTabsProps) {
  const tabs = ['Pending', 'Complete', 'Deleted']

  return (
    <div className="border-b border-gray-200">
      <div className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={cn(
              'pb-3 px-1 text-sm font-medium transition-colors relative',
              activeTab === tab
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  )
}
