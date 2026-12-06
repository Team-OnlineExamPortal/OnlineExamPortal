# Screenshots and visual evidence

Every figure is numbered and captioned. The **Data source** column states exactly how each image was produced.

- **UI capture with synthetic fixture data**: the real React client (`client/`, run with Vite) was captured with Playwright. Its API calls were answered by clearly synthetic fixtures (names such as "Demo Student", `*@example.test`, exam titles ending "(demo)"), because no database was available when capturing. The screens, layout and behaviour are the real application's; the data is not real.
- **Rendered from evidence file**: a summary drawn from a JSON/text file already in this repository. These are **not** screenshots of GitHub, Jenkins or any other tool, and each image carries a notice saying so.
- **Original capture**: images that were already in this folder, taken from the running application with synthetic local fixtures.

Regenerate everything with `node scripts/capture-screenshots.cjs` (needs `npm ci` in `client/` and Playwright with Chromium).

| Fig. | File | Caption | Use case / requirement | Data source |
|---|---|---|---|---|
| 1 | `fig-01-login.png` | Student sign-in screen with credentials entered | FR-001 register/login | UI capture with synthetic fixture data |
| 2 | `fig-02-registration.png` | Student account creation form (public registration always creates a Student) | FR-001, SEC-001 | UI capture with synthetic fixture data |
| 3 | `fig-03-student-dashboard.png` | Student dashboard listing currently open exams, each one click from "Start exam" | FR-006, NFR-003 (at most 3 clicks) | UI capture with synthetic fixture data |
| 4 | `fig-04-exam-attempt.png` | Timed exam attempt: question, options, countdown timer, question navigator and "All answers saved" status | FR-007, FR-008, FR-009 | UI capture with synthetic fixture data |
| 5 | `fig-05-exam-review-state.png` | Navigator showing answered (green) and marked-for-review (amber) questions | FR-008 | UI capture with synthetic fixture data |
| 6 | `fig-06-student-history.png` | Student's own exam history with scores and status | FR-014 | UI capture with synthetic fixture data |
| 7 | `fig-07-admin-question-bank.png` | Administrator question bank: create form plus list with Edit/Disable and an already-disabled question | FR-003, FR-002 | UI capture with synthetic fixture data |
| 8 | `admin-scheduling.jpg` | Administrator exam scheduling form and scheduled exams | FR-004 | Original capture (synthetic local fixtures) |
| 9 | `fig-09-backlog-board.png` | All 27 backlog stories grouped by sprint with story points, assignees and status | Agile backlog (FR/NFR/SEC stories) | Rendered from evidence file: `docs/final-submission/evidence/backlog.json` |
| 10 | `fig-10-ci-pipeline-summary.png` | Jenkins pipeline stages and the recorded results of the validated run | CI/CD, NFR-001, NFR-002, SEC-006 | Rendered from evidence file: `Jenkinsfile` + `docs/evidence/release-summary.json` |
| 11 | `fig-11-test-coverage-summary.png` | Server and client line, statement, function and branch coverage against the 80% gate | NFR-005, unit/branch coverage report | Rendered from evidence file: `docs/final-submission/evidence/coverage.json` |
| 12 | `fig-12-static-analysis-summary.png` | ESLint static analysis: 58 files, 0 errors, 0 warnings | Static analysis | Rendered from evidence file: `docs/final-submission/evidence/static-analysis.json` |
| 13 | `student-result.jpg` | Student's submitted result | FR-012, FR-013, FR-014 | Original capture (synthetic local fixtures) |
| 14 | `admin-exam-report.jpg` | Administrator exam-wise report | FR-015 | Original capture (synthetic local fixtures) |
| 15 | `admin-student-report.jpg` | Administrator student-wise report | FR-015 | Original capture (synthetic local fixtures) |

## Notes and limits

- Fig. 9 shows 12 stories in Sprint 1 and 15 in Sprint 2 (27 total), as listed in `backlog.json`. `agile-evidence.md` quotes 13 and 15 closed milestone items, so those counts may include one non-backlog item.
- Fig. 10 shows the counts recorded for run 44678707349 (128 server and 15 client tests). Later revisions have 137 and 29 tests, as in Fig. 11.
- Not included because they cannot be produced without access to the live services: real screenshots of the GitHub Project board, pull-request review comments, per-member commit pages and the Jenkins/GitHub Actions run page. Take those from GitHub directly and add them here as Fig. 16 onward.
