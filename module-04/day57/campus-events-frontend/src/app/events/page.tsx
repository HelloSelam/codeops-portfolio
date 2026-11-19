"use client";

import { useEffect, useState } from "react";
import EventCard from "@/components/EventCard";
import EventFilterBar from "@/components/EventFilterBar";
import Pagination from "@/components/Pagination";
import { getEvents } from "@/services/eventService";
import type { Event, EventFilters } from "@/types/event";

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filters, setFilters] = useState<EventFilters>({
    page: 1,
    limit: 6,
    sortBy: "eventDate",
    order: "asc",
  });

  const [search, setSearch] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        setLoading(true);
        setError("");

        const data = await getEvents(filters);

        setEvents(data.items);
        setTotalPages(data.totalPages);
      } catch {
        setError("Unable to load events. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, [filters]);

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  function handleFilterChange(updatedFilters: EventFilters) {
    setFilters(updatedFilters);
  }

  function handlePageChange(page: number) {
    setFilters((previous) => ({
      ...previous,
      page,
    }));

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="events-page">
      <div className="page-heading">
        <span className="section-label">EXPLORE YOUR CAMPUS</span>
        <h1>Discover All Events</h1>
        <p>Find workshops, seminars, and activities happening around you.</p>
      </div>

      <div className="events-controls">
        <input
          className="search-input"
          type="search"
          placeholder="Search events by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <EventFilterBar
          filters={filters}
          onChange={handleFilterChange}
        />
      </div>

      {loading && (
        <p className="status-message">Loading events...</p>
      )}

      {!loading && error && (
        <p className="error-message">{error}</p>
      )}

      {!loading && !error && filteredEvents.length === 0 && (
        <div className="empty-state">
          <h3>No events found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}

      {!loading && !error && filteredEvents.length > 0 && (
        <>
          <p className="results-count">
            Showing {filteredEvents.length} event(s)
          </p>

          <div className="events-grid">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          <Pagination
            page={filters.page || 1}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}