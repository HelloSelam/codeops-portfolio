import type {
  Event,
  Session,
  PaginatedEvents,
  EventFilters,
} from "@/types/event";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_URL) {
  throw new Error("API URL is not configured");
}

export async function getEvents(
  filters: EventFilters = {}
): Promise<PaginatedEvents> {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.append(key, String(value));
    }
  });

  const response = await fetch(
    `${API_URL}/events?${params.toString()}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}

export async function getUpcomingEvents(): Promise<Event[]> {
  const response = await fetch(`${API_URL}/events/upcoming`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch upcoming events");
  }

  return response.json();
}

export async function getEventById(id: string): Promise<Event> {
  const response = await fetch(`${API_URL}/events/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Event not found");
  }

  return response.json();
}

export async function getEventSessions(
  id: string
): Promise<Session[]> {
  const response = await fetch(`${API_URL}/events/${id}/sessions`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch sessions");
  }

  return response.json();
}

export async function getSessionById(
  id: string,
  sessionId: string
): Promise<Session> {
  const response = await fetch(
    `${API_URL}/events/${id}/sessions/${sessionId}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Session not found");
  }

  return response.json();
}

export async function createEvent(
  event: Omit<Event, "id">
): Promise<Event> {
  const response = await fetch(`${API_URL}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(event),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.message?.toString() || "Failed to create event"
    );
  }

  return response.json();
}