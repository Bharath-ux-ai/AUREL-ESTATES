"use client";

import { useMemo, useState } from "react";
import type { FilterState, Residence } from "@/types/residence";
import { ResidenceCard } from "@/components/residence/ResidenceCard";
import { ResidenceFilters } from "@/components/residence/ResidenceFilters";
import { Button } from "@/components/ui/Button";

const INITIAL_FILTERS: FilterState = {
  category: "",
  bedrooms: "",
  location: "",
  sortBy: "featured",
};

interface ResidenceGridProps {
  residences: Residence[];
}

export function ResidenceGrid({ residences }: ResidenceGridProps) {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  const categories = useMemo(
    () => Array.from(new Set(residences.map((r) => r.propertyType))),
    [residences]
  );

  const bedroomOptions = useMemo(
    () => Array.from(new Set(residences.map((r) => r.bedrooms))).sort((a, b) => a - b),
    [residences]
  );

  const locations = useMemo(
    () => Array.from(new Set(residences.map((r) => r.precinct))),
    [residences]
  );

  const filtered = useMemo(() => {
    const matches = residences.filter((item) => {
      if (filters.category && item.propertyType !== filters.category) return false;
      if (filters.bedrooms && item.bedrooms !== Number(filters.bedrooms)) return false;
      if (filters.location && item.precinct !== filters.location) return false;
      return true;
    });

    return [...matches].sort((a, b) => {
      switch (filters.sortBy) {
        case "bedrooms-desc":
          return b.bedrooms - a.bedrooms;
        case "area-desc":
          return b.builtUpAreaSqFt - a.builtUpAreaSqFt;
        case "name-asc":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }, [residences, filters]);

  return (
    <div className="space-y-12">
      <ResidenceFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
        categories={categories}
        bedroomOptions={bedroomOptions}
        locations={locations}
        resultCount={filtered.length}
        totalCount={residences.length}
      />

      {filtered.length > 0 ? (
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((residence, index) => (
            <ResidenceCard
              key={residence.slug}
              residence={residence}
              index={index}
              variant="catalog"
            />
          ))}
        </div>
      ) : (
        <div className="border border-[#85877E]/25 bg-[#20221D]/45 px-8 py-16 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
            No Matching Concepts
          </p>
          <h3 className="mt-3 font-serif text-3xl text-[#F2F0E9]">
            No residences match the selected criteria.
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm font-light text-[#F2F0E9]/72">
            Reset the filters above to browse all conceptual AUREL ESTATES villas in Coimbatore.
          </p>
          <div className="mt-8">
            <Button onClick={() => setFilters(INITIAL_FILTERS)} variant="outline" withArrow={false}>
              Reset All Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
