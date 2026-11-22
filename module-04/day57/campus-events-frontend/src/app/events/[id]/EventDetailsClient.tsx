"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  getEventById,
  getEventSessions,
} from "@/services/eventService";
import type { Event, Session } from "@/types/event";

export default function EventDetailsClient() {
  const { id } = useParams<{ id: string }>();

  const [event, setEvent] = useState<Event | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [error, setError] = useState("");
  const [sessionsError, setSessionsError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadEvent() {
      try {
        setLoading(true);
        setError("");

        const data = await getEventById(id);

        if (!cancelled) {
          setEvent(data);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load event details. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    async function loadSessions() {
      try {
        setSessionsLoading(true);
        setSessionsError("");

        const data = await getEventSessions(id);

        if (!cancelled) {
          if (Array.isArray(data)) {
            setSessions(data);
          } else {
            setSessionsError(
              "The sessions endpoint returned an unexpected response format."
            );
          }
        }
      } catch {
        if (!cancelled) {
          setSessionsError("Unable to load event sessions.");
        }
      } finally {
        if (!cancelled) {
          setSessionsLoading(false);
        }
      }
    }

    loadEvent();
    loadSessions();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading event details...</p>;
  }

  if (error || !event) {
    return (
      <section className="details-page">
        <p className="error-message">
          {error || "Event not found."}
        </p>
        <Link href="/events" className="back-link">
          ← Back to Events
        </Link>
      </section>
    );
  }

  return (
    <section className="details-page">
      <Link href="/events" className="back-link">
        ← Back to Events
      </Link>

      <div className="event-details-card">
        <div className="event-card-top">
          <span className="category-badge">{event.category}</span>

          <span className={event.isPublished ? "published" : "unpublished"}>
            {event.isPublished ? "Published" : "Draft"}
          </span>
        </div>

        <h1>{event.title}</h1>

        <p className="details-description">{event.description}</p>

        <div className="details-information">
          <div>
            <span>Location</span>
            <strong>{event.location}</strong>
          </div>

          <div>
            <span>Date</span>
            <strong>
              {new Date(event.eventDate).toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </strong>
          </div>

          <div>
            <span>Time</span>
            <strong>
              {new Date(event.eventDate).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}
            </strong>
          </div>
        </div>
      </div>

      <div className="sessions-section">
        <div className="section-heading">
          <div>
            <span className="section-label">EVENT SCHEDULE</span>
            <h2>Sessions</h2>
            <p>Explore the sessions planned for this event.</p>
          </div>
        </div>

        {sessionsLoading && (
          <p className="status-message">Loading sessions...</p>
        )}

        {!sessionsLoading && sessionsError && (
          <p className="error-message">{sessionsError}</p>
        )}

        {!sessionsLoading &&
          !sessionsError &&
          sessions.length === 0 && (
            <p className="status-message">
              No sessions have been added to this event yet.
            </p>
          )}

        {!sessionsLoading && !sessionsError && sessions.length > 0 && (
          <div className="sessions-list">
            {sessions.map((session) => (
              <article className="session-card" key={session.id}>
                <div>
                  <h3>{session.title}</h3>
                  <p>📍 {session.room}</p>
                  <p>
                    {new Date(session.startsAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                    {" – "}
                    {new Date(session.endsAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                <Link
                  href={`/events/${id}/sessions/${session.id}`}
                  className="details-button"
                >
                  View Session →
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}