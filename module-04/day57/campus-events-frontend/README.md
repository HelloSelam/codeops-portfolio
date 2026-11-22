# Campus Events Frontend

A responsive event management application built with Next.js and TypeScript. It connects to a NestJS REST API to help users discover campus events, explore event sessions, and create new events.

## Features

- Home dashboard displaying upcoming events.
- Browse all campus events.
- Filter events by category, location, and publication status.
- Search events by title.
- Sort events by date and title.
- Paginated event listings.
- View event details and associated sessions.
- View individual session details.
- Create new events through a form.
- Responsive layout for mobile and desktop devices.
- Loading, error, and empty states.

## Technologies

- Next.js
- React
- TypeScript
- CSS
- Native Fetch API
- NestJS REST API

## Project Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

### 3. Start the backend

Start the Campus Events NestJS API on port 3000.

Ensure CORS allows requests from `http://localhost:3001`.

### 4. Start the frontend

```bash
npm run dev -- -p 3001
```

Open:

http://localhost:3001

## API Integration

The frontend communicates with the NestJS backend using the native Fetch API.

Endpoints used:

- `GET /api/events`
- `GET /api/events/upcoming`
- `GET /api/events/:id`
- `GET /api/events/:id/sessions`
- `GET /api/events/:id/sessions/:sessionId`
- `POST /api/events`

Event filtering, sorting, and pagination are handled through backend query parameters. Title search is performed on the frontend using the fetched events.

## Environment

The backend must be running before using the frontend features that require API data.