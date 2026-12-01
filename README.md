# Healthcare Management API (NestJS)

Backend API for a **hospital / clinic management system** that manages patients, medical staff,
and appointments. Built with NestJS, TypeORM, and PostgreSQL, with interactive Swagger documentation.

## Features

- **Patient management**: create, list, search by keyword, update, and deactivate patients
- **Staff management**: create, list, search, update, and archive staff records
- **Appointment management**: schedule appointments between patients and staff, with purpose and status
- **Swagger / OpenAPI docs** generated from decorators, available at `/api`
- **DTO validation** with `class-validator` and `class-transformer`
- **Global exception filter** with consistent error responses and request logging
- **Custom exceptions** (not found, bad request, invalid authentication, remote call errors)
- Environment-based configuration with `@nestjs/config`, including database timezone
- UUID primary keys and soft status flags instead of hard deletes

## Tech Stack

NestJS 10 · TypeScript · PostgreSQL · TypeORM · Swagger · class-validator · Jest

## Modules

```
src/
├── patient-management/       # patients
├── staff-management/         # doctors & staff
├── appointment-management/   # appointments
└── common/                   # DTOs, exception filter, custom exceptions, utils
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/patient-management` | Register a patient |
| GET | `/patient-management?keyword=` | List / search patients |
| GET | `/patient-management/:id` | Patient details |
| PATCH | `/patient-management/:id` | Update a patient |
| PATCH | `/patient-management/:id/deactivate` | Deactivate a patient |
| POST | `/staff-management` | Add a staff member |
| GET | `/staff-management` | List / search staff |
| GET | `/staff-management/:id` | Staff details |
| PATCH | `/staff-management/:id` | Update a staff member |
| PATCH | `/staff-management/:id/archive` | Archive a staff member |
| POST | `/appointment-management` | Create an appointment |
| GET | `/appointment-management` | List appointments |
| GET | `/appointment-management/:id` | Appointment details |
| PATCH | `/appointment-management/:id` | Update an appointment |

Full request and response schemas are available in Swagger at `http://localhost:3000/api`.

## Getting Started

```bash
npm install
cp .env.example .env   # then fill in your values
npm run start:dev
```

## Environment Variables

| Variable | Description |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME` | PostgreSQL connection |
| `DB_LOGGING` | Log SQL queries (`true` / `false`) |
| `DB_SYNC` | Auto-sync schema (`1` for development only) |
| `DB_TIMEZONE` | Database timezone, e.g. `Asia/Jakarta` |

## Scripts

```bash
npm run start:dev   # development with watch mode
npm run build       # compile to dist/
npm run test        # unit tests
npm run lint        # ESLint
```
