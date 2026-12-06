## WebSocket and Real-Time Updates

The Campus Events API uses Socket.IO through a NestJS WebSocket Gateway to deliver real-time event and session updates.

### Gateway

`EventsGateway` uses the `/events` namespace and handles authenticated socket connections, subscriptions, and real-time notifications.

### Authentication

Clients provide their JWT access token during the WebSocket handshake.

The gateway verifies the token using the application's access-token secret and HS256 algorithm. Invalid, expired, or refresh tokens are rejected.

### Rooms

- `user:{id}` – Personal room automatically joined after authentication.
- `event:{id}` – Event room joined after passing event visibility authorization.

### Event Subscriptions

Clients use:

- `watchEvent` – Subscribe to an event.
- `unwatchEvent` – Leave an event room.

Event subscriptions are authorized using `EventPolicy.canView()`. Unauthorized and nonexistent events return a generic error.

### Real-Time Notifications

The EventsService emits application events after successful updates:

- `event.updated`
- `session.updated`

The EventsGateway listens for these events and broadcasts notifications to the corresponding event room:

- `eventUpdated`
- `sessionUpdated`

The service does not depend directly on the gateway.

### Reconnection

After reconnecting, clients authenticate again, restore their previous event subscriptions, and retrieve the latest event information through `watchEvent`.

The REST API remains the source of truth for event and session data.