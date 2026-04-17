'use client';

import { FilterType } from './TodoApp';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
}

export default function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount,
}: TodoFilterProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: totalCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-4">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
            filter === f.value
              ? 'bg-white text-violet-600 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {f.label}
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === f.value
                ? 'bg-violet-100 text-violet-600'
                : 'bg-gray-200 text-gray-400'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
