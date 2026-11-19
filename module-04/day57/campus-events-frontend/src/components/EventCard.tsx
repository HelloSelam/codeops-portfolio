import Link from "next/link";
import type { Event } from "@/types/event";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const date = new Date(event.eventDate);

  return (
    <article className="event-card">
      <div className="event-card-top">
        <span className="category-badge">{event.category}</span>

        <span className={event.isPublished ? "published" : "unpublished"}>
          {event.isPublished ? "Published" : "Draft"}
        </span>
      </div>

      <h3>{event.title}</h3>

      <p className="event-description">
        {event.description}
      </p>

      <div className="event-info">
        <p>📍 {event.location}</p>
        <p>
          📅{" "}
          {date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
      </div>

      <Link href={`/events/${event.id}`} className="details-button">
        View Details →
      </Link>
    </article>
  );
}