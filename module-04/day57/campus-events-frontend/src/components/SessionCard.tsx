import Link from "next/link";
import type { Session } from "@/types/event";

interface SessionCardProps {
  session: Session;
  eventId: string;
}

export default function SessionCard({
  session,
  eventId,
}: SessionCardProps) {
  const startTime = new Date(session.startsAt);
  const endTime = new Date(session.endsAt);

  return (
    <article className="session-card">
      <div>
        <span className="session-label">SESSION</span>
        <h3>{session.title}</h3>
        <p>📍 {session.room}</p>
      </div>

      <div className="session-time">
        <p>
          {startTime.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })}
          {" – "}
          {endTime.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })}
        </p>

        <Link
          href={`/events/${eventId}/sessions/${session.id}`}
          className="session-link"
        >
          View Session →
        </Link>
      </div>
    </article>
  );
}