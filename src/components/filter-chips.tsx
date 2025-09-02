'use client'

interface FilterChipsProps {
  label: string
  options: string[]
  selected: string
  onSelect: (value: string) => void
}

export function FilterChips({ label, options, selected, onSelect }: FilterChipsProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`px-4 py-2 text-sm rounded-xl transition-all duration-300 hover:scale-105 ${
              selected === option
                ? 'bg-primary text-white shadow-lg font-medium'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium'
            }`}
          >
            {option === 'all' ? 'All' : option}
          </button>
        ))}
      </div>
    </div>
  )
}
