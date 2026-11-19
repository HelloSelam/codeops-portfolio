"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import { getUpcomingEvents } from "@/services/eventService";
import type { Event } from "@/types/event";

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await getUpcomingEvents();
        setEvents(data.slice(0, 3));
      } catch {
        setError("Unable to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">YOUR CAMPUS, YOUR COMMUNITY</span>

          <h1>
            Discover What's
            <br />
            Happening on Campus
          </h1>

          <p>
            Explore workshops, technology events, seminars and activities.
            Find your next opportunity to learn, connect and grow.
          </p>

          <Link href="/events" className="primary-button">
            Explore Events →
          </Link>
        </div>
      </section>

      <section className="upcoming-section">
        <div className="section-heading">
          <div>
            <span className="section-label">DON'T MISS OUT</span>
            <h2>Upcoming Events</h2>
            <p>Find something exciting happening around campus.</p>
          </div>

          <Link href="/events" className="view-all">
            View All Events →
          </Link>
        </div>

        {loading && <p className="status-message">Loading events...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && events.length === 0 && (
          <p className="status-message">
            No upcoming events found. Check back later!
          </p>
        )}

        {!loading && !error && events.length > 0 && (
          <div className="events-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}