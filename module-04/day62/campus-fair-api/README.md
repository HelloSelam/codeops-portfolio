## Authorization and Role-Based Access Control

The Campus Events API uses JWT authentication and role-based authorization to control access to events and sessions.

### User Roles

- **Admin:** Can create, view, update, and delete any event and manage sessions for any event.
- **Organizer:** Can create events and manage only events and sessions they own.
- **Student:** Can view published events and their sessions but cannot create or update events or sessions.

### Event Ownership

Each event contains an `organizerId` property that identifies its owner.

The organizer ID is obtained from the authenticated user's JWT rather than accepted from the request body.

### Authorization Rules

- Admins can manage any event.
- Organizers can manage only their own events.
- Students cannot perform event or session management operations.
- Students cannot view unpublished events or their sessions.
- Organizers attempting to access another organizer's event receive a 404 response.
- Unauthorized student management requests receive a 403 response.
- Missing events and sessions return 404 responses.
- Session updates verify that the session belongs to the event specified in the URL.

### Authorization Implementation

The project uses:

- `Roles` decorator for role metadata.
- `RolesGuard` for role-based access restrictions.
- `EventPolicy` for event ownership rules.
- `EventOwnershipGuard` for protecting event and session management routes.
- Service-level authorization checks for event and session updates.
