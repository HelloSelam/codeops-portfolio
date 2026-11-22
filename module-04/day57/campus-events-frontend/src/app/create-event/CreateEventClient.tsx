"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createEvent } from "@/services/eventService";

export default function CreateEventClient() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    eventDate: "",
    category: "",
    isPublished: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const newEvent = await createEvent({
        ...formData,
        eventDate: new Date(formData.eventDate).toISOString(),
      });

      router.push(`/events/${newEvent.id}`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create event. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="create-event-page">
      <div className="create-event-heading">
        <span className="section-label">SHARE AN EXPERIENCE</span>
        <h1>Create a New Event</h1>
        <p>Fill in the details below to add an event to campus.</p>
      </div>

      <form className="create-event-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h2>Event Information</h2>
          <p>Provide the basic information about your event.</p>
          <div className="form-group">
            <label htmlFor="title">Event Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Tech Innovation Summit"
              value={formData.title}
              onChange={handleChange}
              required
              minLength={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe your event..."
              value={formData.description}
              onChange={handleChange}
              rows={5}
              required
            />
          </div>

        </div>

        <hr className="form-section-divider" />

        <div className="form-section">
          <h2>Event Details</h2>
          <p>Tell attendees where and when the event will take place.</p>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. Main Hall"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                name="category"
                type="text"
                placeholder="e.g. technology"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="eventDate">Event Date and Time</label>
            <input
              id="eventDate"
              name="eventDate"
              type="datetime-local"
              value={formData.eventDate}
              onChange={handleChange}
              min={new Date().toISOString().slice(0, 16)}
              required
            />
          </div>

        </div>

        <div className="publication-box">
          <label htmlFor="isPublished">Publication Status</label>

          <select
            id="isPublished"
            name="isPublished"
            value={String(formData.isPublished)}
            onChange={(e) =>
              setFormData((previous) => ({
                ...previous,
                isPublished: e.target.value === "true",
              }))
            }
          >
            <option value="true">Published</option>
            <option value="false">Draft</option>
          </select>

          <p>
            Published events are visible to attendees. Draft events
            remain unpublished.
          </p>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <Link href="/events" className="cancel-button">
            Cancel
          </Link>

          <button type="submit" disabled={loading}>
            {loading ? "Creating Event..." : "Create Event"}
          </button>
        </div>
      </form>
    </section>
  );
}