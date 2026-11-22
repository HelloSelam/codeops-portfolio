import { Suspense } from "react";
import EventDetailsClient from "./EventDetailsClient";

export default function EventDetailsPage() {
  return (
    <Suspense
      fallback={
        <p className="status-message">
          Loading event details...
        </p>
      }
    >
      <EventDetailsClient />
    </Suspense>
  );
}