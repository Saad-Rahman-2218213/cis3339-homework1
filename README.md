# CIS 3339 Homework 1: Student Management System

Vue 3 (Composition API, Vue Router, Pinia) frontend + Express REST API + MongoDB (Mongoose).
Features: students (add / search / display / delete), courses (add / list / delete),
enrollments (enroll a student, list a course roster, remove an enrollment), with duplicate
prevention and cascading deletes.

## Required software

- Node.js 18 or newer (with npm)
- MongoDB Community Edition 5.0 or newer, running locally (no authentication, no Atlas)
- A modern web browser

## Environment variables

The real `.env` file is committed at the project root:

```
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

It contains no passwords or secrets. The database and all collections/indexes are created
automatically on first start; no setup, seed, import, or migration step is needed.

## Install, build, run

1. Start MongoDB Community Edition locally, for example:
   - Linux (systemd): `sudo systemctl start mongod`
   - macOS (Homebrew): `brew services start mongodb-community`
   - Windows: start the "MongoDB Server" service (or run `mongod`)
2. From the project root:

```bash
npm install        # installs root, backend, and frontend dependencies
npm run build      # builds the Vue app into frontend/dist
npm start          # starts Express, which serves the API and the built app
```

3. Open **http://localhost:3000** in a browser.

Refreshing any routed page (for example `/courses`) works because Express falls back to `index.html`.

## Development mode (optional)

```bash
npm run dev:backend    # API on http://localhost:3000
npm run dev:frontend   # Vite dev server (proxies /api to the backend)
```

## Project structure

```
.env                      local MongoDB configuration (committed)
package.json              root scripts: install, build, start
backend/
  server.js               Express app, MongoDB connection, serves frontend/dist
  models/                 Student, Course, Enrollment (Mongoose schemas + unique indexes)
  routes/                 /api/students, /api/courses, /api/enrollments
frontend/src/
  views/                  Students, Courses, Enrollments, NotFound
  components/             forms, tables, search, roster, nav, toast, state messages
  stores/                 Pinia stores (students, courses, enrollments, notify)
  router/                 Vue Router configuration
```

## REST API

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/students?name=` | List students, optionally filtered by name |
| POST | `/api/students` | Add `{ name, studentId, phone, zip }` (409 on duplicate ID) |
| DELETE | `/api/students/:id` | Delete a student and their enrollments |
| GET | `/api/courses` | List courses |
| POST | `/api/courses` | Add `{ courseId, name }` (409 on duplicate ID) |
| DELETE | `/api/courses/:id` | Delete a course and its enrollments |
| GET | `/api/enrollments?course=<id>` | Enrollments (with student details) for a course |
| POST | `/api/enrollments` | Enroll `{ student, course }` (404 if missing, 409 if duplicate) |
| DELETE | `/api/enrollments/:id` | Remove one enrollment |
