"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  getEventById,
  getSessionById,
} from "@/services/eventService";
import type { Event, Session } from "@/types/event";

export default function SessionDetailsClient() {
  const { id, sessionId } = useParams<{
    id: string;
    sessionId: string;
  }>();

  const [session, setSession] = useState<Session | null>(null);
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadDetails() {
      try {
        setLoading(true);
        setError("");

        const [sessionData, eventData] = await Promise.all([
          getSessionById(id, sessionId),
          getEventById(id),
        ]);

        if (!cancelled) {
          setSession(sessionData);
          setEvent(eventData);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load session details.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDetails();

    return () => {
      cancelled = true;
    };
  }, [id, sessionId]);

  if (loading) {
    return <p className="status-message">Loading session details...</p>;
  }

  if (error || !session) {
    return (
      <section className="details-page">
        <p className="error-message">
          {error || "Session not found."}
        </p>

        <Link href={`/events/${id}`} className="back-link">
          ← Back to Event
        </Link>
      </section>
    );
  }

  return (
    <section className="details-page">
      <Link href={`/events/${id}`} className="back-link">
        ← Back to Event
      </Link>

      <div className="event-details-card">
        <span className="section-label">SESSION DETAILS</span>

        <h1>{session.title}</h1>

        {event && (
          <p className="session-parent-event">
            Part of <strong>{event.title}</strong>
          </p>
        )}

        <div className="details-information">
          <div>
            <span>Room</span>
            <strong>{session.room}</strong>
          </div>

          <div>
            <span>Date</span>
            <strong>
              {new Date(session.startsAt).toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </strong>
          </div>

          <div>
            <span>Starts At</span>
            <strong>
              {new Date(session.startsAt).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}
            </strong>
          </div>

          <div>
            <span>Ends At</span>
            <strong>
              {new Date(session.endsAt).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}