"use client"

interface BotFilterProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
}

export function BotFilter({ activeFilter, onFilterChange }: BotFilterProps) {
  const filters = [
    { id: "all", label: "All Bots" },
    { id: "running", label: "Running" },
    { id: "paused", label: "Paused" },
    { id: "stopped", label: "Stopped" },
  ]

  return (
    <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-colors ${
            activeFilter === filter.id ? "bg-[#10b981] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
