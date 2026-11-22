import { Suspense } from "react";
import SessionDetailsClient from "./SessionDetailsClient";

export default function SessionDetailsPage() {
  return (
    <Suspense
      fallback={
        <p className="status-message">
          Loading session details...
        </p>
      }
    >
      <SessionDetailsClient />
    </Suspense>
  );
}