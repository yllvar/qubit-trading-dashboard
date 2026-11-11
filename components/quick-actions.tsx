"use client"

interface QuickActionsProps {
  onCreateBot: () => void
  onAddExchange?: () => void
}

export function QuickActions({ onCreateBot, onAddExchange }: QuickActionsProps) {
  return (
    <section className="mb-4">
      <h2 className="font-semibold text-gray-800 mb-3">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onCreateBot}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 flex flex-col items-center justify-center transition-all hover:-translate-y-1 hover:shadow-md"
        >
          <div className="w-10 h-10 bg-[#10b981] rounded-full flex items-center justify-center mb-2">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 7H7v6h6V7z" />
              <path
                fillRule="evenodd"
                d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="text-sm font-medium text-gray-700">Create Bot</span>
        </button>
        <button
          onClick={onAddExchange}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 flex flex-col items-center justify-center transition-all hover:-translate-y-1 hover:shadow-md"
        >
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mb-2">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
          </div>
          <span className="text-sm font-medium text-gray-700">Add Exchange</span>
        </button>
      </div>
    </section>
  )
}
