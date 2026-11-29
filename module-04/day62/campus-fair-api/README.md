# Campus Events API – JWT Authentication

A REST API built with **NestJS and TypeScript** for managing campus events, users, and authentication.

This project implements JWT-based authentication with access tokens, refresh tokens, password hashing, protected routes, and role-based authorization.

## Features

### Authentication
- User registration with email and password validation.
- Password hashing using Argon2.
- Duplicate email prevention.
- User login with credential verification.
- Access token and refresh token generation.
- Separate secrets and expiration times for access and refresh tokens.
- JWT authentication using Passport JWT Strategy.
- Protected routes using a global JWT authentication guard.
- Refresh token rotation and reuse prevention.
- Logout with refresh token invalidation.

### Security
- Passwords are never returned in API responses.
- New users are automatically assigned the `student` role.
- Users cannot assign themselves administrative roles during registration.
- JWT signatures and expiration are verified.
- Refresh tokens are hashed before being stored.
- Request validation using NestJS ValidationPipe and class-validator.

### Additional Features
- Role-based authorization using RolesGuard.
- Request ID middleware.
- Swagger API documentation.
- CORS configuration for the frontend application.

## Technologies Used

- NestJS
- TypeScript
- Node.js
- Passport.js
- JWT (JSON Web Tokens)
- Argon2
- class-validator
- class-transformer
- @nestjs/config
- Swagger / OpenAPI
- Postman

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/HelloSelam/codeops-portfolio/tree/master/module-04/day61/campus-events-api  
```

Navigate into the project:

```bash
cd campus-events-api
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root.

Add the following variables:

```env
PORT=3000
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
```

Replace the placeholder secrets with strong, randomly generated values.

For example, you can generate secrets using:

```bash
openssl rand -base64 48
```

Generate a different secret for each token type.

**Important:** Never commit your `.env` file or expose your secret keys.

### Running the Application

Start the development server:

```bash
npm run start:dev
```

The API will be available at:

`http://localhost:3000`

The API uses the `/api` global prefix.

## API Endpoints

All authentication endpoints use the `/api/auth` prefix.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Log in and receive tokens | Public |
| POST | `/api/auth/refresh` | Refresh access and refresh tokens | Public |
| GET | `/api/auth/me` | Get the authenticated user's information | Required |
| POST | `/api/auth/logout` | Log out and invalidate the refresh token | Required |

## Authentication Flow

### 1. Registration

A user submits an email and password.

- The email is checked for duplicates.
- The password is hashed using Argon2.
- The user is assigned the default `student` role.
- The password hash is not included in the response.

### 2. Login

The user submits their email and password.

- The credentials are verified.
- An access token and refresh token are generated.
- The tokens use separate secrets and expiration times.
- The refresh token is hashed and stored.

### 3. Accessing Protected Routes

Protected routes require a valid access token.

Include the token in the request header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The JWT Strategy verifies the token and attaches the authenticated user to `request.user`.

### 4. Refreshing Tokens

When the access token expires, the client can submit a valid refresh token to `/api/auth/refresh`.

- The refresh token is verified.
- Its hash is compared with the stored hash.
- New access and refresh tokens are issued.
- The previous refresh token becomes invalid.

### 5. Logout

The user sends a request to `/api/auth/logout` with a valid access token.

The stored refresh-token hash is cleared, preventing that refresh token from being used again.

## Testing

Authentication endpoints were tested using **Postman**.

The following test scenarios were completed successfully:

| No. | Test Scenario | Expected Result |
|---|---|---|
| 1 | Successful user registration | 201 Created |
| 2 | Register with an existing email | 409 Conflict |
| 3 | Register with invalid email and short password | 400 Bad Request |
| 4 | Successful login | 200 OK |
| 5 | Login with an incorrect password | 401 Unauthorized |
| 6 | Access protected route without a token | 401 Unauthorized |
| 7 | Access protected route with a valid access token | 200 OK |
| 8 | Refresh tokens using a valid refresh token | Successful response |
| 9 | Reuse an old refresh token | 401 Unauthorized |
| 10 | Logout and attempt to refresh again | Successful logout, then 401 Unauthorized |

Screenshots of the Postman test results are included in the project submission.

## API Documentation

Swagger documentation is available at:

`http://localhost:3000/docs`

It provides an interactive interface for viewing and testing the API endpoints.

## Project Notes

The current user repository uses in-memory storage for demonstration and assessment purposes. User data and stored refresh-token hashes are not persistent and will be lost when the server restarts.

For production use, a persistent database should be integrated.

## Author

Developed as part of the CodeOps Backend Development Track.

**Project:** Campus Events API  
**Assessment:** Day 61 – Authentication with JWT