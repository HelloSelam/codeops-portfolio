# Campus Events API

A RESTful backend API built with **NestJS** and **TypeScript** for managing campus events and their sessions.

The API supports event creation, filtering, sorting, pagination, upcoming events, and session retrieval. It also demonstrates NestJS request lifecycle concepts, including middleware, guards, interceptors, pipes, and DTO validation.

## Technologies Used

- NestJS
- TypeScript
- Node.js
- Express
- class-validator
- class-transformer
- RxJS

## Features

- Retrieve all campus events.
- Filter events by category, location, and publication status.
- Sort events by title or event date.
- Paginate event results.
- Retrieve upcoming events.
- Retrieve an individual event by ID.
- Retrieve sessions belonging to an event.
- Create new events with DTO validation.
- Protect event creation using an API key guard.
- Generate and return request IDs using middleware.
- Log incoming requests and request execution time.
- Validate query parameters using pipes.

## Project Structure

```text
src/
├── common/
│   ├── request-id.middleware.ts
│   ├── api-key.guard.ts
│   └── timing.interceptor.ts
├── events/
│   ├── dto/
│   │   ├── create-event.dto.ts
│   │   └── find-events-query.dto.ts
│   ├── events.controller.ts
│   ├── events.service.ts
│   └── events.module.ts
├── app.module.ts
└── main.ts
```

## Installation

### 1. Clone the repository

```bash
git clone <https://github.com/HelloSelam/codeops-portfolio/tree/master/module-04/day59/campus-events-api>
```

### 2. Navigate to the project directory

```bash
cd campus-events-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
API_KEY=campus-events-secret
```

Replace the example API key with a secure value before deploying.

**Important:** Never commit your actual `.env` file to GitHub.

### 5. Start the development server

```bash
npm run start:dev
```

The API will be available at:

```text
http://localhost:3000/api
```

## API Endpoints

All endpoints use the `/api` prefix.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/events` | Retrieve all events |
| GET | `/events/upcoming` | Retrieve upcoming events |
| GET | `/events/:id` | Retrieve an event by ID |
| GET | `/events/:id/sessions` | Retrieve sessions for an event |
| GET | `/events/:id/sessions/:sessionId` | Retrieve a specific session |
| POST | `/events` | Create a new event |
| GET | `/events/example?page=2` | Demonstrate ParseIntPipe |

### Filtering, Sorting, and Pagination

The events endpoint supports query parameters:

- `category` – Filter by event category.
- `location` – Filter by event location.
- `isPublished` – Filter by publication status.
- `sortBy` – Sort by `eventDate` or `title`.
- `order` – Sort in `asc` or `desc` order.
- `page` – Select the page number.
- `limit` – Set the number of results per page.

Example:

```text
GET /api/events?category=Technology&isPublished=true&sortBy=eventDate&order=asc&page=1&limit=5
```

### Creating an Event

Send a POST request to:

```text
POST /api/events
```

Example request body:

```json
{
  "title": "Campus Technology Summit",
  "description": "A technology and innovation event for students.",
  "location": "Main Hall",
  "eventDate": "2026-12-04T09:00:00.000Z",
  "category": "Technology",
  "isPublished": true
}
```

The endpoint requires a valid API key in the request header:

| Header | Value |
|---|---|
| `x-api-key` | Your configured API key |

## NestJS Request Lifecycle

The project demonstrates several NestJS components:

- **Middleware:** Generates or accepts a request ID, adds it to the response header, and logs incoming requests.
- **Guard:** Protects event creation by checking the API key.
- **Interceptor:** Logs request execution time.
- **Pipes:** Validates and transforms incoming request data, including numeric query parameters.
- **DTO Validation:** Uses `class-validator`, `class-transformer`, and the global `ValidationPipe` to validate incoming data.

## Testing

The API can be tested using Postman.

1. Start the NestJS development server.
2. Send requests to the API endpoints using the appropriate HTTP methods.
3. Test event retrieval, filtering, sorting, and pagination.
4. Test event creation with valid and invalid request bodies.
5. Test protected event creation with missing, incorrect, and valid API keys.
6. Test invalid event and session IDs.
7. Test the `ParseIntPipe` endpoint with valid and invalid numeric values.
8. Check the terminal for request logs and execution times.
9. Check response headers for the generated `X-Request-ID`.

## Data Storage

This project uses in-memory arrays to store events and sessions.

Data is available while the application is running but resets when the server restarts. No external database is configured.

## Running the Application

Development:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
```

Start the production build:

```bash
npm run start:prod
```

