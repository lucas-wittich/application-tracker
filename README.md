# JobTracker — Personal Job / Application Tracker

A personal job application tracker built as a full-stack project with a typed React UI and a FastAPI backend. It supports structured application stages, an append-only status history timeline, and notes per application.

## Features

- **Applications**
  - CRUD for applications
  - Canonical stage pipeline: `wishlist → applied → screening → interview → offer → rejected`
  - Status history includes an **initial history row at creation**
- **Status timeline**
  - Vertical timeline with “Latest” marker
  - Time-ago labels and consistent ordering
- **Notes**
  - Add notes to an application
  - Notes list displayed on the detail page
- **Frontend UX**
  - Vite + React + TypeScript
  - Tailwind CSS v4 + shadcn/ui
  - React Router
  - Dark/light theme toggle (default: dark)

## Tech Stack

**Backend**
- FastAPI
- PostgreSQL
- SQLAlchemy
- Alembic (database migrations)

**Frontend**
- Vite + React + TypeScript
- Tailwind CSS v4
- shadcn/ui (Radix-based UI primitives)

**Dev/Runtime**
- Docker + Docker Compose
- Makefile targets for common workflows


## Quickstart (Docker Compose)

### Prerequisites
- Docker + Docker Compose
- Make (optional, but recommended)

### 1) Configure environment
Create a `.env` in the repo root (or copy from `.env.example` if you have one):

```bash
POSTGRES_USER=jobtracker
POSTGRES_PASSWORD=jobtracker
POSTGRES_DB=jobtracker
DATABASE_URL=postgresql+psycopg://jobtracker:jobtracker@db:5432/jobtracker
````

### 2) Start everything

```bash
make up
```

This starts:

* PostgreSQL at `localhost:5432`
* Backend API at `http://localhost:8000` (FastAPI docs at `http://localhost:8000/docs`)
* Frontend at `http://localhost:5173`

### 3) Stop everything

```bash
make down
```

## Database Migrations (Alembic)

This project uses **Alembic** to version and apply database schema changes.

## API Overview

Entities:

* `Application`
* `Note`
* `ApplicationStatusHistory`

Stage changes write to status history and update the current stage.

## Frontend Overview

Pages:

* Applications list page (working)
* Application detail page:
  * Current stage card (badges, “expires soon” indicator if applicable)
  * Stage update form
  * Notes editor + notes list
  * Status history timeline

## Development Notes

### Hot reload

* Frontend uses Vite dev server (containerized)
* Backend runs with Uvicorn `--reload` in development compose

### Common pitfalls

* If the backend cannot connect to the database, verify `DATABASE_URL` points to host `db` (the compose service name), not `localhost`.

## License

For personal projects, a permissive license (e.g., MIT) is typical. Add `LICENSE` if you plan to publish publicly.
