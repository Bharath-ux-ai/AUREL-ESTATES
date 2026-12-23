"use client";

import { RotateCcw } from "lucide-react";
import type { FilterState } from "@/types/residence";

interface ResidenceFiltersProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  categories: string[];
  bedroomOptions: number[];
  locations: string[];
  resultCount: number;
  totalCount: number;
}

export function ResidenceFilters({
  filters,
  onChange,
  onReset,
  categories,
  bedroomOptions,
  locations,
  resultCount,
  totalCount,
}: ResidenceFiltersProps) {
  const hasActiveFilters =
    Boolean(filters.category) ||
    Boolean(filters.bedrooms) ||
    Boolean(filters.location) ||
    filters.sortBy !== "featured";

  return (
    <div className="border-y border-[#85877E]/25 bg-[#20221D]/60 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
        <label className="flex flex-col gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
            Category
          </span>
          <select
            aria-label="Filter by property category"
            value={filters.category}
            onChange={(e) => onChange({ ...filters, category: e.target.value })}
            className="h-11 border border-[#85877E]/35 bg-[#151713] px-3.5 text-sm text-[#F2F0E9] transition-colors focus:border-[#B7A17A] focus:outline-none"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
            Bedrooms
          </span>
          <select
            aria-label="Filter by bedroom count"
            value={filters.bedrooms}
            onChange={(e) => onChange({ ...filters, bedrooms: e.target.value })}
            className="h-11 border border-[#85877E]/35 bg-[#151713] px-3.5 text-sm text-[#F2F0E9] transition-colors focus:border-[#B7A17A] focus:outline-none"
          >
            <option value="">Any Bedrooms</option>
            {bedroomOptions.map((count) => (
              <option key={count} value={String(count)}>
                {count} Bedrooms
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
            Location / Enclave
          </span>
          <select
            aria-label="Filter by location"
            value={filters.location}
            onChange={(e) => onChange({ ...filters, location: e.target.value })}
            className="h-11 border border-[#85877E]/35 bg-[#151713] px-3.5 text-sm text-[#F2F0E9] transition-colors focus:border-[#B7A17A] focus:outline-none"
          >
            <option value="">All Coimbatore Concepts</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
            Sort Order
          </span>
          <select
            aria-label="Sort residences"
            value={filters.sortBy}
            onChange={(e) =>
              onChange({
                ...filters,
                sortBy: e.target.value as FilterState["sortBy"],
              })
            }
            className="h-11 border border-[#85877E]/35 bg-[#151713] px-3.5 text-sm text-[#F2F0E9] transition-colors focus:border-[#B7A17A] focus:outline-none"
          >
            <option value="featured">Curated Order</option>
            <option value="bedrooms-desc">Most Bedrooms</option>
            <option value="area-desc">Largest Built-up Area</option>
            <option value="name-asc">Alphabetical (A–Z)</option>
          </select>
        </label>

        <div className="flex items-center justify-between gap-4 sm:col-span-2 lg:col-span-1 lg:justify-end">
          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilters}
            className="inline-flex h-11 w-full items-center justify-center gap-2 border border-[#85877E]/45 px-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] transition-colors hover:border-[#B7A17A] hover:text-[#B7A17A] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Clear Filters</span>
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#85877E]/20 pt-4 text-xs text-[#85877E]">
        <p>
          Showing <span className="text-[#F2F0E9]">{resultCount}</span> of{" "}
          <span className="text-[#F2F0E9]">{totalCount}</span> conceptual residences
        </p>
        <p className="uppercase tracking-[0.16em]">
          All listings represent fictional demonstration properties
        </p>
      </div>
    </div>
  );
}
