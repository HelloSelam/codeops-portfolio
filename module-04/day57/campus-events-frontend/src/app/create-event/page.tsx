import { Suspense } from "react";
import CreateEventClient from "./CreateEventClient";

export default function CreateEventPage() {
  return (
    <Suspense
      fallback={
        <p className="status-message">
          Loading event form...
        </p>
      }
    >
      <CreateEventClient />
    </Suspense>
  );
}