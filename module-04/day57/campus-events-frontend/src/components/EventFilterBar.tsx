import type { EventFilters } from "@/types/event";

interface EventFilterBarProps {
  filters: EventFilters;
  onChange: (filters: EventFilters) => void;
}

export default function EventFilterBar({
  filters,
  onChange,
}: EventFilterBarProps) {
  function updateFilter(key: keyof EventFilters, value: string) {
    onChange({
      ...filters,
      [key]: value,
      page: 1,
    });
  }

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Filter by category..."
        value={filters.category || ""}
        onChange={(e) => updateFilter("category", e.target.value)}
      />

      <input
        type="text"
        placeholder="Filter by location..."
        value={filters.location || ""}
        onChange={(e) => updateFilter("location", e.target.value)}
      />

      <select
        value={filters.isPublished || ""}
        onChange={(e) => updateFilter("isPublished", e.target.value)}
      >
        <option value="">All publication statuses</option>
        <option value="true">Published</option>
        <option value="false">Draft</option>
      </select>

      <select
        value={filters.sortBy || "eventDate"}
        onChange={(e) => updateFilter("sortBy", e.target.value)}
      >
        <option value="eventDate">Sort by date</option>
        <option value="title">Sort by title</option>
      </select>

      <select
        value={filters.order || "asc"}
        onChange={(e) => updateFilter("order", e.target.value)}
      >
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </div>
  );
}