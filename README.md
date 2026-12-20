# Online Exam Portal

**Schedule exams. Take them securely. Get graded instantly.**

This is a full-stack online examination system for colleges. Administrators build a multiple-choice question bank and schedule timed exams. Students sit those exams in the browser, with automatic saving and a server-enforced deadline, and see their scores as soon as they finish. The server marks every attempt, so answer keys never reach the browser.

Developed by **Team 13** (project ID **OEP-2026-13**) for **Software Engineering (UE24CS341A), PES University**.

---

## Team 13

| Member | SRN | Module | GitHub |
|---|---|---|---|
| **Saikavin S** | PES1UG24CS402 | Authentication & Administration | [Saikavin-S](https://github.com/Saikavin-S) |
| **Samarth Kotian** | PES1UG24CS406 | Question Bank & Exam Evaluation | [samarthkotian](https://github.com/samarthkotian) |
| **Samrudh C Patil** | PES1UG24CS417 | Exam Management & Attempt Processing | [Samrudh7-0045](https://github.com/Samrudh7-0045) |
| **Satyam Goyal** | PES1UG24CS424 | Student Examination & Performance | [satyamgoyal06](https://github.com/satyamgoyal06) |

Security, integration, testing and release validation were shared across the team.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Application Workflow](#application-workflow)
- [API Overview](#api-overview)
- [Testing and Quality Assurance](#testing-and-quality-assurance)
- [CI/CD](#cicd)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Troubleshooting](#troubleshooting)
- [Scope and Limitations](#scope-and-limitations)

## Overview

Running exams on paper or in generic form tools makes it hard to control timing, protect the questions and mark fairly. This project provides one controlled environment where:

- Administrators maintain a categorized question bank and schedule exams within a start/end window.
- Students see only the exams that are currently open and start them in a click.
- Each attempt gets its own randomly selected set of questions, saved answers and a deadline set by the server clock.
- Attempts are finalized and graded automatically, either on submission or when time runs out.
- Students review their own results, and administrators review reports by exam or by student.

The server holds the question bank, the answer keys and the clock. The browser is only a presentation layer.

## Features

### Authentication and Access Control

- Student registration and login with a unique, normalized email address.
- Two roles, **Student** and **Administrator**, enforced on the server for every protected route. The role is read from the database on each request rather than trusted from the token.
- Public registration always creates a Student. Administrator accounts are provisioned with a seed command.
- Passwords hashed with bcrypt (8 to 72 bytes accepted). Login takes similar time for known and unknown emails, to prevent account enumeration.
- JWT access tokens (HS256) that always expire; the default lifetime is one hour.
- Audit log of failed logins and rejected (401/403) requests. Only an allowlist of fields is written, so passwords, tokens and request bodies never reach the log.

### Question Bank (Administrator)

- Create, edit, categorize and disable multiple-choice questions.
- Each question has 2 to 10 options and one correct option.
- Disabling a question removes it from future exams but keeps it available to attempts that already include it.
- Filter questions by category.

### Exam Scheduling (Administrator)

- Create exams with a title, category, duration, start/end window, number of questions and optional negative marking.
- Scheduling is checked against the number of active questions available in the exam's category.

### Taking an Exam (Student)

- The dashboard lists only exams that are open right now, based on the server's time.
- Questions are drawn at random from the exam's category, and the selection is stored per attempt.
- Timed attempts with a countdown. The deadline is the earlier of the exam duration and the exam window end.
- A question navigator with answered and **marked for review** states.
- Answers are saved automatically. Saves are version-checked on the server, and failed saves are kept in the browser and replayed once the connection returns.
- Reloading the page restores the active attempt.
- Only one active attempt per student per exam, enforced by a unique database index.
- Answer keys and unassigned questions are never exposed to students.

### Grading and Results

- Manual submission or automatic submission at the deadline. A background sweep runs every 5 seconds to finalize overdue attempts, and late writes are rejected.
- Scoring is +1 per correct answer and 0 for an unanswered question. When the exam has negative marking enabled, a wrong answer costs 1.
- Finalizing an attempt records its status and result in a single atomic write, so concurrent submissions cannot produce two results.
- Students see only their own results and history.
- Administrators get reports by exam and by student, with attempt count, average score and totals.

### Security

- Input is validated strictly by type and length. Request bodies and queries containing `$`-prefixed, dotted or prototype-polluting keys are rejected to block NoSQL injection.
- Helmet security headers, CORS restricted to the configured client origin, and a 100 KB JSON body limit.
- Every response carries an `X-Request-Id`, which also appears in audit events.
- The production container runs as a non-root user.

## Screenshots

The images below were captured from the real React client using synthetic demo data. See [docs/screenshots/README.md](docs/screenshots/README.md) for how each figure was produced.

| Sign in | Student dashboard |
|---|---|
| ![Student sign-in](docs/screenshots/fig-01-login.png) | ![Student dashboard](docs/screenshots/fig-03-student-dashboard.png) |

| Timed exam attempt | Administrator question bank |
|---|---|
| ![Exam attempt](docs/screenshots/fig-04-exam-attempt.png) | ![Question bank](docs/screenshots/fig-07-admin-question-bank.png) |

## Technology Stack

| Layer | Technologies | Purpose |
|---|---|---|
| Frontend | React 19, React Router 7, Vite | Student portal and administrator console |
| Backend | Node.js 22, Express 4 | REST API, validation and authorization |
| Database | MongoDB 8.2, Mongoose | Users, questions, exams and attempts |
| Authentication | jsonwebtoken, bcrypt | Access tokens and password hashing |
| Hardening | Helmet, CORS | Security headers and origin control |
| Web server | nginx | Serves the React build and proxies `/api` |
| Containerization | Docker, Docker Compose | Local and test deployment, with an optional HTTPS overlay |
| Backend testing | Jest, Supertest, `node:test` | Unit, API and real-database integration tests |
| Frontend testing | Vitest, React Testing Library, jsdom | Component and interaction tests |
| Static analysis | ESLint | Code quality for the server, client and scripts |
| CI/CD | Jenkins, GitHub Actions | Automated validation and deployment checks |
| Version control | Git, GitHub | Collaboration and issue/PR tracking |

## System Architecture

The React client talks to the Express API over REST. In the container deployment, nginx serves the built client and proxies `/api` requests to the API, so the browser sees a single origin. MongoDB is reachable only on the internal Docker network.

```mermaid
flowchart TD
    UI["React Client"] -->|"HTTP(S)"| NGINX["nginx (static files + /api proxy)"]
    NGINX -->|"REST + JWT"| API["Express API"]
    API --> DB[("MongoDB")]
    API --> AUDIT["Audit log (JSON lines)"]
    WORKER["Deadline worker (every 5 s)"] --> DB
    API --- WORKER
```

The backend is organized into focused modules under `server/src/`:

| Module | Responsibility |
|---|---|
| `auth.js`, `audit.js` | Registration, login, JWT validation, role checks and audit logging |
| `admin.js` | Administrator-only student listing |
| `questions.js` | Question bank management |
| `exams.js` | Exam scheduling, availability and metadata |
| `attempts.js` | Starting, restoring and saving timed attempts |
| `submissions.js`, `deadlines.js` | Atomic finalization and automatic submission at the deadline |
| `grading.js`, `domain.js` | Private answer-key snapshots, question selection and scoring |
| `results.js`, `reports.js` | Student results and administrator reports |
| `input.js`, `errors.js` | Input safety checks and consistent error responses |

`domain.js` holds the selection and scoring logic as pure functions with no Express or Mongoose dependency, so it can be tested in isolation.

## Getting Started

### Prerequisites

Pick one of the two routes:

- **Docker:** Docker Engine with the Compose plugin, or Docker Desktop. The HTTPS overlay needs Compose 2.24.4 or newer.
- **Local Node.js:** Node.js 22.12 or newer, plus MongoDB Community Server installed locally (or a `MONGO_URI` pointing at an existing database).

### 1. Clone the Repository

```bash
git clone https://github.com/Team-OnlineExamPortal/OnlineExamPortal.git
cd OnlineExamPortal
```

### 2a. Run with Docker (recommended)

Set a random signing secret of at least 32 characters, then build and start the stack.

**macOS / Linux:**

```bash
export JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(48).toString('hex'))")
docker compose up --build -d --wait
```

**Windows PowerShell:**

```powershell
$env:JWT_SECRET = node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
docker compose up --build -d --wait
```

If Node.js is not installed, use any random string of 32 or more characters for `JWT_SECRET`.

Open **http://localhost:8080**. Only the web port is published, and it is bound to loopback by default.

Create an administrator account. Set the credentials in your terminal first so they are not stored in a file:

```bash
export ADMIN_EMAIL=admin@example.com
export ADMIN_PASSWORD='choose-a-strong-password'
docker compose exec -e ADMIN_EMAIL -e ADMIN_PASSWORD api npm run seed:users
```

On PowerShell, set the same variables with `$env:ADMIN_EMAIL = "..."` and `$env:ADMIN_PASSWORD = "..."`.

To stop the application while keeping the database volume:

```bash
docker compose down
```

> Adding `--volumes` deletes the stored data. Use it only for an intentional reset. Keep the same `JWT_SECRET` between restarts, because changing it signs everyone out.

### 2b. Run locally with Node.js

From the repository root:

```bash
npm start
```

The launcher installs dependencies when the lockfiles change, starts MongoDB, the API and the Vite dev server, and prints the address to open (**http://localhost:5173** by default). It generates and stores a signing secret in `.local/`, and keeps the database outside the repository so data persists between runs.

- If `mongod` is not on your `PATH`, set `OEP_MONGOD` to its full path, or set `MONGO_URI` to use an existing database.
- Press `Ctrl+C` to stop all services.

Create an administrator in a second terminal, from `server/`, using the launcher's database:

**macOS / Linux:**

```bash
cd server
MONGO_URI=mongodb://127.0.0.1:27018/oep ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD='choose-a-strong-password' npm run seed:users
```

**Windows PowerShell:**

```powershell
cd server
$env:MONGO_URI = "mongodb://127.0.0.1:27018/oep"
$env:ADMIN_EMAIL = "admin@example.com"
$env:ADMIN_PASSWORD = "choose-a-strong-password"
npm run seed:users
```

Re-running the seed command is safe: existing accounts are skipped, never overwritten. To also create a demo student, set `STUDENT_EMAIL` and `STUDENT_PASSWORD`.

### 2c. Run each service manually

Use this route when you want to run the API and client separately.

```bash
# Terminal 1: API
cd server
npm ci
cp .env.example .env        # then set MONGO_URI and a strong JWT_SECRET
npm run dev                 # or: npm start
```

```bash
# Terminal 2: client
cd client
npm ci
cp .env.example .env
npm run dev
```

The API listens on `http://localhost:5000` and the client on `http://localhost:5173`.

### 3. Sign In

1. Open the application URL.
2. Choose **Create account** to register a student, or sign in with the administrator you seeded. Administrators are taken to the administration console, and students to the dashboard.

### HTTPS Deployment

An HTTPS overlay is included. Put `tls.crt` and `tls.key` in a directory and point `OEP_TLS_DIR` at its absolute path:

```bash
docker compose -f compose.yaml -f compose.https.yaml up --build -d --wait
```

The application is then served at **https://localhost:8443**. For a real deployment, use the institution's own certificate and domain.

## Environment Configuration

### API (`server/.env`)

| Variable | Purpose | Default |
|---|---|---|
| `PORT` | API port | `5000` |
| `MONGO_URI` | MongoDB connection string (**required**) | none |
| `JWT_SECRET` | Token signing secret (**required**, use 32+ random characters) | none |
| `JWT_EXPIRES_IN` | Access-token lifetime | `1h` |
| `BCRYPT_ROUNDS` | bcrypt cost factor | `10` |
| `CLIENT_ORIGIN` | Browser origin allowed by CORS | `http://localhost:5173` |
| `AUDIT_LOG_FILE` | Location of the audit log | `logs/audit.log` |

### Client (`client/.env`)

| Variable | Purpose | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the API | `http://localhost:5000/api` |

Restart Vite after changing client environment values.

### Docker Compose and Launcher

| Variable | Purpose | Default |
|---|---|---|
| `JWT_SECRET` | Signing secret passed to the API container (**required**) | none |
| `OEP_WEB_PORT` | Host port for the web container | `8080` |
| `OEP_HTTPS_PORT` | Host port for the HTTPS overlay | `8443` |
| `OEP_TLS_DIR` | Directory holding `tls.crt` and `tls.key` for the HTTPS overlay | none |
| `OEP_CLIENT_PORT` | Client port used by `npm start` | `5173` |
| `OEP_MONGO_PORT` | MongoDB port used by `npm start` | `27018` |
| `OEP_MONGOD` | Path to the `mongod` binary for `npm start` | `mongod` on `PATH` |

### Seed Command

| Variable | Purpose |
|---|---|
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Administrator account to create (**required**) |
| `ADMIN_NAME` | Display name (default `Administrator`) |
| `STUDENT_EMAIL`, `STUDENT_PASSWORD`, `STUDENT_NAME` | Optional demo student |

Never commit `.env` files or secrets. They are already git-ignored.

## Application Workflow

**Administrator**

1. Sign in with a seeded administrator account.
2. Add questions to the question bank, each with a category, 2 to 10 options and the correct option.
3. Schedule an exam: choose a category, number of questions, duration, availability window and whether wrong answers lose marks. The category needs at least as many active questions as the exam asks for.
4. After students have taken the exam, open the **exam report** or a **student report**.

**Student**

1. Register and sign in.
2. Open the dashboard and pick an exam from those currently open.
3. Start the exam. Answer questions, move freely between them and mark any for review. Answers save automatically.
4. Submit, or let the timer end the attempt. The result appears immediately.
5. Open **History** to see all past results.

### Behavior Worth Knowing

- The exam window and every deadline use the **server** clock, so changing the device clock has no effect.
- An attempt expires at `start time + duration`, or at the end of the exam window if that comes first.
- A student can have only one active attempt per exam. Starting again returns a conflict until the first attempt ends.
- A disabled question stays in attempts that already include it.

## API Overview

Protected endpoints expect:

```http
Authorization: Bearer <access_token>
```

| Area | Method and Endpoint | Access |
|---|---|---|
| Health | `GET /api/health` | Public |
| Readiness (database ping) | `GET /api/ready` | Public |
| Register | `POST /api/auth/register` | Public |
| Login | `POST /api/auth/login` | Public |
| Current user | `GET /api/auth/me` | Any signed-in user |
| List students | `GET /api/auth/students`, `GET /api/admin/students` | Administrator |
| List all exams | `GET /api/exams` | Administrator |
| Schedule an exam | `POST /api/exams` | Administrator |
| Open exams | `GET /api/exams/available` | Signed-in user |
| Exam metadata | `GET /api/exams/:id` | Signed-in user |
| Exam questions | `GET /api/exams/:id/questions` | Student with an active attempt |
| List questions | `GET /api/questions?category=` | Administrator |
| Create question | `POST /api/questions` | Administrator |
| Edit question | `PUT /api/questions/:id` | Administrator |
| Disable question | `PATCH /api/questions/:id/disable` | Administrator |
| Start attempt | `POST /api/exams/:id/attempts` | Student |
| Restore attempt | `GET /api/attempts/:id` | Attempt owner |
| Save answer or review flag | `PUT /api/attempts/:id/answers` | Attempt owner |
| Submit attempt | `POST /api/attempts/:id/submit` | Student |
| My results | `GET /api/results/me` | Student |
| One of my results | `GET /api/results/:id` | Student (own results only) |
| Exam report | `GET /api/reports/exams/:id` | Administrator |
| Student report | `GET /api/reports/students/:id` | Administrator |

Errors use a consistent JSON shape with a machine-readable code (for example `VALIDATION_ERROR`, `NOT_FOUND`, `ACTIVE_ATTEMPT_EXISTS`, `ATTEMPT_EXPIRED`). Question payloads sent to students never include `correctOption`.

A ready-made [Postman collection](docs/postman/OEP.postman_collection.json) covers these flows; its [README](docs/postman/README.md) explains how to run it with Newman.

## Testing and Quality Assurance

Testing covers pure logic, API behavior, authorization, security rules, the React interface and real-database integration.

### Testing Approach

| Type | Examples |
|---|---|
| Unit testing | Question selection, scoring and negative marking, input checks, error handling |
| API testing | Registration, login, role guards, exam scheduling, attempt lifecycle, results and reports |
| Security testing | Invalid and expired tokens, privilege escalation, NoSQL operator injection, answer-key exposure, audit-log redaction |
| Frontend component testing | Login, dashboard, exam attempt, offline answer retry, administrator screens |
| Database integration testing | Atomic finalization, concurrent submissions and owner-scoped results against a real MongoDB |
| Performance and availability | Concurrent load probe and sampled readiness checks against a deployed stack |
| Static analysis | ESLint across server, client and scripts |

### Run the Tests

From the repository root, run the server and client suites together:

```bash
npm test
```

Or run them separately:

```bash
cd server && npm test            # Jest; no MongoDB needed
cd client && npm test            # Vitest
```

Coverage and the evaluation-module run:

```bash
cd server && npm run test:coverage
cd server && npm run test:domain   # scoring/selection module only
cd client && npm run test:coverage
```

Both the server and the client enforce a minimum of **80%** for lines, statements, functions and branches.

Static analysis and production build:

```bash
npm run lint                     # from the repository root
cd client && npm run build
```

### Real-Database Integration Tests

These tests exercise atomic submission, concurrent finalization and owner-scoped results on a real MongoDB. Start the disposable test database exposed by the CI Compose overlay, then point the runner at it:

```bash
docker compose -f compose.yaml -f compose.ci.yaml up -d mongo
OEP_TEST_MONGO_URI=mongodb://127.0.0.1:27018/oep_ci node server/scripts/test-results-integration.js
```

If neither `OEP_TEST_MONGO_URI` nor a local `mongod` (`OEP_TEST_MONGOD`) is available, the suite is skipped.

### Load, Availability and Security Probes

| Script | Purpose |
|---|---|
| `server/scripts/load-test-attempt.js` | Concurrent authenticated reads of an active attempt, with latency percentiles |
| `server/scripts/monitor-availability.js` | Samples the readiness endpoint over a scheduled exam window |
| `scripts/deployment-smoke.cjs` | End-to-end smoke test of a deployed stack |
| `scripts/security-validation.cjs` | Bounded security regression and fuzzing probe, restricted to loopback targets |
| `scripts/verify-audit.cjs` | Checks that the audit log has the required events and no secrets |

### Recorded Results

| Check | Result |
|---|---|
| Server automated tests | **137 passed** across 14 suites |
| Client automated tests | **29 passed** across 5 files |
| Real-MongoDB integration tests | 9 passed in the CI run |
| ESLint | 0 errors, 0 warnings |
| Server coverage | 91.1% lines, 89.7% statements, 91.6% functions, 80.2% branches |
| Client coverage | 94.7% lines, 92.2% statements, 91.0% functions, 81.0% branches |
| Security probe | 298 requests across 10 checks (bounded regression and seeded fuzzing) against the HTTPS deployment |
| Load probe (CI profile) | 20 concurrent clients for 30 s; p95 latency under 50 ms against a 500 ms target |
| Availability probe | 100% successful readiness samples over a two-minute monitored exam window |
| Typed test cases | 187 unit, integration and system cases documented in `docs/test-cases.xlsx` |

The test counts above were re-run on **20 December 2026**. Coverage, load and availability figures come from the archived evidence in [`docs/final-submission/evidence/`](docs/final-submission/evidence/) and [`docs/evidence/`](docs/evidence/). The load and availability numbers describe one CI runner and a short test window. They are not a long-term production guarantee, and passing tests show the results of the executed checks, not the absence of all defects.

## CI/CD

The `Jenkinsfile` defines the full validation pipeline:

1. Install locked dependencies.
2. Run ESLint.
3. Run server and client tests with coverage, the domain-only run, and the client build.
4. Build and deploy the Compose stack over HTTPS.
5. Verify that the submission package is complete.
6. Run the real-MongoDB integration tests.
7. Seed an administrator, then run the deployment smoke test, security validation, load and availability measurement, and the audit-log check.

`.github/workflows/validation.yml` runs this Jenkinsfile on every pull request and on pushes to `main`, using a disposable Jenkins controller on an isolated GitHub runner. Each run uploads a `project-validation-evidence` artifact containing logs, coverage, latency and readiness results.

CI generates a fresh JWT secret, a synthetic administrator password and a one-day TLS certificate for every run. See [docs/deployment.md](docs/deployment.md) for details, including how to adapt the pipeline to a normal Jenkins installation.

## Project Structure

| Path | Contents |
|---|---|
| `server/src/` | Express API: routes, models, authorization, grading and audit logic |
| `server/tests/` | Jest unit and API test suites |
| `server/scripts/` | Seed, integration, load and availability scripts |
| `client/src/` | React application: pages, auth context, API client and tests |
| `client/nginx.conf`, `client/nginx.https.conf` | nginx configuration for HTTP and HTTPS deployments |
| `scripts/` | Local launcher, deployment smoke test, security validation and evidence tooling |
| `compose.yaml` | Docker Compose stack: MongoDB, API and web |
| `compose.https.yaml` | HTTPS overlay |
| `compose.ci.yaml` | CI-only overlay that exposes MongoDB for integration tests |
| `Jenkinsfile`, `ci/jenkins/` | Validation pipeline and Jenkins controller image |
| `.github/workflows/` | GitHub Actions wrapper that runs the Jenkins pipeline |
| `docs/` | Reports, requirements traceability, test cases, evidence, screenshots and plans |
| `docs/final-submission/` | Final submission package: report PDFs, presentation, test-case workbook, evidence |
| `evidence/` | Raw logs from a green CI run |
| `CONTRIBUTING.md` | Team workflow for branches, commits and pull requests |
| `RELEASE_NOTES.md` | Release contents and tagging notes |

## Documentation

- [Final Submission Package](docs/final-submission/README.md)
- [Complete Submission (PDF)](docs/final-submission/OEP-2026-13_Complete_Submission.pdf)
- [Project Synopsis (PDF)](docs/OEP-2026-13_Synopsis.pdf)
- [SRS, Architecture and Test Plan (PDF)](docs/OEP-2026-13_SRS_SAD_STP_Combined.pdf)
- [Validation and Release Report (PDF)](docs/OEP-2026-13_Validation_and_Release_Report.pdf)
- [Requirements Traceability](docs/requirements-traceability.md)
- [Test Cases](docs/test-cases.md)
- [Deployment and Pipeline](docs/deployment.md)
- [Security Validation Plan](docs/security-validation-plan.md)
- [Static Analysis Report](docs/static-analysis-report.md)
- [Maintenance Plan](docs/maintenance-plan.md)
- [Deviations from the Baseline Documents](docs/deviations.md)
- [Schedule and Gantt Chart](docs/gantt-and-schedule.md)
- [Agile Evidence](docs/final-submission/agile-evidence.md)
- [Demo Plan](docs/demo-plan.md)
- [Release Notes](RELEASE_NOTES.md)

## Troubleshooting

| Problem | Suggested Check |
|---|---|
| `docker compose up` fails with a `JWT_SECRET` message | Export `JWT_SECRET` (32+ characters) in the same terminal before running Compose |
| Cannot sign in after restarting | The `JWT_SECRET` changed. Use the same secret between restarts, then sign in again |
| `npm start` reports that MongoDB is required | Install MongoDB Community Server, set `OEP_MONGOD` to the `mongod` path, or set `MONGO_URI` |
| `npm start` says a project port is in use | Stop the other instance, or change `PORT`, `OEP_CLIENT_PORT` or `OEP_MONGO_PORT` |
| Windows reports `EPERM` during dependency installation | Stop the running project with `Ctrl+C`, then run `npm start` again |
| Browser shows a CORS error | Make sure `CLIENT_ORIGIN` matches the client address exactly, and that `VITE_API_BASE_URL` points at the API |
| Administrator cannot sign in | Public registration only creates students. Run the seed command to create an administrator |
| Cannot start an exam | Check that the exam window is open now, and that the category has enough active questions |
| "Active attempt already in progress" | The student already has an unfinished attempt for this exam. Reload the exam page in the original tab to restore it, or wait until it ends |
| Check whether the API can reach the database | Open `/api/ready` (through the web port in Docker, or on the API port when running locally) |
| API fails to start under Docker | Run `docker compose logs api` |
| HTTPS overlay fails | Confirm `OEP_TLS_DIR` is an absolute path containing `tls.crt` and `tls.key`, and that Compose is 2.24.4 or newer |

## Scope and Limitations

- The supplied Docker Compose setup is intended for local development, testing and demonstrations.
- For an internet-facing release, use institution-issued HTTPS certificates, enable database authentication, configure backups, and apply the institution's data-retention and result-release policy.
- Questions are single-answer multiple-choice only.
- Administrator accounts can only be created with the seed command. There is no in-app administrator registration.
- Results are released to students as soon as an attempt is submitted.
- Results are stored inside the attempt record rather than in a separate collection. This keeps finalization atomic on a standalone MongoDB server.
- The load and availability measurements describe a CI runner and a short monitored window, so they do not establish long-term capacity or uptime.
- The Postman collection is provided, but no Newman run result is stored in the repository.
- Faculty use the Administrator role; there is no separate faculty role.
