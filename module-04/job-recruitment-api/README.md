# Job Application & Recruitment Management API

A backend REST API built with **NestJS** and **TypeScript** that connects job seekers with recruiters. Recruiters can manage companies and job vacancies, while job seekers can browse published opportunities, upload CVs, and submit applications.

## Project Overview

The Job Application & Recruitment Management API is designed to organize key recruitment activities in one system. It provides authentication, role-based access control, job and application management, CV handling, notifications, and administrative overview endpoints.

### User Roles

- **JOB_SEEKER** — browse published jobs, upload CVs, submit applications, view application progress, and access CV analysis features.
- **RECRUITER** — create and manage company profiles, publish job vacancies, review applications, and update application statuses.
- **ADMIN** — view platform-level statistics and oversee users, companies, jobs, and applications.

Public registration is intended for job seekers and recruiters. Admin accounts should be created through a controlled development or administrative process, not public registration.

## Main Features

- User registration and login with password hashing.
- JWT-based authentication and role-based authorization.
- Company profile creation and management by recruiters.
- Job vacancy creation, updating, publishing, and deletion.
- Public access to published job vacancies.
- Job application submission and application-status management.
- CV uploads and file downloads.
- Local, rule-based CV skill extraction and job matching.
- In-app notifications and real-time notification delivery with Socket.IO.
- Email notifications through Nodemailer and SMTP.
- Admin dashboard and read-only overview endpoints.
- Request validation, centralized exception handling, Helmet security headers, CORS configuration, and rate limiting.
- Swagger API documentation.

## Technology Stack

| Area | Technology |
|---|---|
| Backend framework | NestJS |
| Language | TypeScript |
| Runtime | Node.js |
| Authentication | Passport, JWT, bcrypt |
| Validation | class-validator, class-transformer |
| File uploads | Multer |
| PDF processing | pdf-parse |
| DOCX processing | Mammoth |
| Real-time communication | Socket.IO |
| Email | Nodemailer, SMTP |
| API documentation | Swagger / OpenAPI |
| Security | Helmet, @nestjs/throttler |
| Data storage | In-memory arrays/repositories |

## Project Structure

The application is organized into feature modules. The main source folders include:

```text
src/
├── auth/
├── users/
├── companies/
├── jobs/
├── applications/
├── uploads/
├── ai/
├── notifications/
├── mail/
├── admin/
├── common/
├── app.module.ts
└── main.ts
```

- **Controllers** define HTTP routes and receive requests.
- **Services** contain business logic.
- **DTOs** define and validate incoming data.
- **Entities/interfaces** describe the application's data structures.
- **Guards and decorators** implement authentication and role-based access.

## Getting Started

### Prerequisites

- Node.js (use a version compatible with the project's NestJS dependencies).
- npm.
- Git.
- Postman (recommended for API testing).

### 1. Clone the repository

```bash
git clone https://github.com/HelloSelam/codeops-portfolio/tree/master/module-04/job-recruitment-api
cd job-recruitment-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root. Use your own values:

```env
PORT=3000
API_PREFIX=api
NODE_ENV=development

JWT_SECRET=replace-this-with-a-long-random-secret
JWT_EXPIRES_IN=2h

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-google-app-password
MAIL_FROM=your-email@gmail.com
```

For Gmail SMTP, `SMTP_PASS` should be a Google App Password when your account is configured to use one. Do not use or commit your normal account password.

**Never commit `.env` or real credentials to GitHub.** The project should keep `.env` in `.gitignore`. Configure the SMTP values only if you want to test email delivery; other API features can be developed and tested independently of a working SMTP account.

### 4. Run the application

```bash
npm run start:dev
```

The API uses port `3000` by default unless `PORT` is changed.

### 5. Open Swagger documentation

With the default configuration, open:

```text
http://localhost:3000/api/docs
```

Swagger provides an interactive view of the available API routes and request schemas.

## API Route Overview

All routes use the global `/api` prefix by default.

| Feature | Method | Route | Access |
|---|---|---|---|
| Authentication | POST | `/api/auth/register` | Public |
| Authentication | POST | `/api/auth/login` | Public |
| Companies | POST | `/api/companies` | Recruiter |
| Jobs | GET | `/api/jobs` | Public |
| Jobs | GET | `/api/jobs/:id` | Public; published jobs |
| Jobs | GET | `/api/jobs/my` | Recruiter |
| Jobs | POST | `/api/jobs` | Recruiter |
| Jobs | PATCH | `/api/jobs/:id` | Owning recruiter |
| Jobs | DELETE | `/api/jobs/:id` | Owning recruiter |
| Applications | POST | `/api/applications` | Job seeker |
| Applications | GET | `/api/applications/my` | Job seeker |
| Applications | GET | `/api/applications/job/:jobId` | Owning recruiter |
| Applications | PATCH | `/api/applications/:id/status` | Owning recruiter |
| CV uploads | POST | `/api/uploads/cv` | Job seeker |
| CV uploads | GET | `/api/uploads/my` | Job seeker |
| CV uploads | GET | `/api/uploads/:id/download` | Owning user |
| Notifications | GET | `/api/notifications/my` | Authenticated user |
| Notifications | PATCH | `/api/notifications/:id/read` | Owning user |
| Admin | GET | `/api/admin/dashboard` | Admin |
| Admin | GET | `/api/admin/users` | Admin |
| Admin | GET | `/api/admin/companies` | Admin |
| Admin | GET | `/api/admin/jobs` | Admin |
| Admin | GET | `/api/admin/applications` | Admin |

The AI module provides CV analysis and job-matching routes. Check the Swagger documentation for the exact route definitions and schemas in the current build. WebSocket notifications are delivered through the configured Socket.IO gateway.

## Authentication

After logging in, use the returned access token for protected endpoints:

```text
Authorization: Bearer <access-token>
```

In Postman, select **Authorization → Bearer Token** and provide the relevant user's token. Routes are protected by JWT authentication and role-based guards. Recruiters are also restricted to managing resources they own.

## Data Storage and Important Limitations

- This project currently uses in-memory data storage rather than an external database.
- **Data stored in memory is lost when the application restarts.** Keep the server running while performing a multi-step demonstration or test.
- Uploaded files are stored locally according to the upload configuration. File metadata is held in memory, so metadata may be lost after a restart.
- CV analysis is local and rule-based: it extracts text and looks for skills/keywords. It does not call a paid external AI service or provide a human-level assessment.
- Email delivery depends on valid SMTP configuration.
- Real-time notifications require a Socket.IO-compatible client to connect to the gateway.

## Testing

Postman can be used to test the REST API. A useful end-to-end workflow is:

1. Register and log in as a recruiter.
2. Create a company.
3. Create a job vacancy and publish it.
4. Confirm that the published job appears in the public jobs list.
5. Register and log in as a job seeker.
6. Upload a CV and submit an application.
7. Log in as the recruiter to review the application and update its status.
8. Verify that a notification is created and, when configured, an email is sent.

Also test invalid credentials, missing tokens, incorrect roles, duplicate applications, invalid request data, and attempts to access another recruiter's resources.

## Testing Evidence

Screenshots demonstrating the API functionality and successful Postman tests are available in the `screenshots/` directory.

## Security Notes

- Passwords are hashed before storage.
- Protected routes require JWT authentication.
- Role-based guards restrict access by user role.
- Ownership checks prevent recruiters from managing another recruiter's resources.
- DTO validation rejects invalid or unexpected request fields.
- Helmet, CORS configuration, and rate limiting are enabled.
- Keep secrets and uploaded CV files out of version control.

## Future Improvements

- Replace in-memory repositories with a persistent database.
- Add automated unit and end-to-end tests.
- Improve file-content validation and production file storage.
- Add pagination and filtering to larger listing endpoints.
- Expand admin moderation and management capabilities.
- Improve CV matching with more advanced, explainable scoring.

## Author

**Selamawit Yeruk**

Project: Job Application & Recruitment Management API