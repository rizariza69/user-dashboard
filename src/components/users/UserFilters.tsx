"use client";

import type { UserFilters, SortField, FilterType } from "@/types";

interface UserFiltersProps {
  filters: UserFilters;
  onChange: (filters: UserFilters) => void;
  totalResults: number;
}

export function UserFiltersComponent({
  filters,
  onChange,
  totalResults,
}: UserFiltersProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, search: e.target.value });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [field, order] = e.target.value.split("-");
    onChange({
      ...filters,
      sortField: field as SortField,
      sortOrder: order as "asc" | "desc",
    });
  };

  const handleFilterChange = (filterType: FilterType) => {
    onChange({ ...filters, filterType });
  };

  const filterButtons: { label: string; value: FilterType }[] = [
    { label: "All Users", value: "all" },
    { label: "Has Pending", value: "hasPending" },
    { label: "No Completed", value: "noCompleted" },
  ];

  return (
    <div className="space-y-4">
      {/* Search & Sort Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={filters.search}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       bg-white transition-all placeholder:text-gray-500"
          />
        </div>

        {/* Sort Select */}
        <select
          value={`${filters.sortField}-${filters.sortOrder}`}
          onChange={handleSortChange}
          className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer placeholder:text-gray-500"
        >
          <option value="name-asc">Name A → Z</option>
          <option value="name-desc">Name Z → A</option>
          <option value="email-asc">Email A → Z</option>
          <option value="pendingTodos-desc">Most Pending Todos</option>
          <option value="totalPosts-desc">Most Posts</option>
        </select>
      </div>

      {/* Filter Buttons & Result Count */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2 flex-wrap">
          {filterButtons.map((btn) => (
            <button
              key={btn.value}
              onClick={() => handleFilterChange(btn.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filters.filterType === btn.value
                  ? "bg-blue-500 text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-gray-500">
          {totalResults} user{totalResults !== 1 ? "s" : ""} found
        </span>
      </div>
    </div>
  );
}
