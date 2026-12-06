# Static analysis report

| Item | Result |
| --- | --- |
| Tool | ESLint 9 (flat config, `eslint.config.mjs`), run as the "Static analysis" stage of the Jenkinsfile and in CI |
| Scope | 58 files (server, client, scripts, tests) |
| Result | **0 errors, 0 warnings** (re-run 6 Dec 2026 with `npm run lint`; archived `evidence/static-analysis.json`) |
| Gate | The Jenkins build fails on any ESLint error |
| Coverage gates | Aggregate 80% lines/statements/functions/branches for server and client (met: server 91.14/89.71/91.57/80.16, client 94.73/92.19/91.04/80.99) |
| Dependency audit | `docs/final-submission/evidence/security-audit-summary.json` |
| SonarQube | **Not executed** (see the additional scan below). The guideline accepts "SonarQube or similar"; ESLint is the executed analyser. `sonar-project.properties` is provided so the team can run SonarQube/SonarCloud and attach its report. |

Findings and actions: no ESLint findings remain. Unused-variable and unsafe-pattern rules are
enforced, and issues found during development were fixed before merge rather than suppressed.

## Additional security-focused scan and dependency audit (6 Dec 2026)

SonarQube was not available, so a second analyser was run: `eslint-plugin-security` (recommended rules) over
`server/src`, `server/scripts` and `client/src` (tests excluded). Evidence: `final-submission/evidence/security-static-scan.json`.

| Rule | Findings | Assessment |
| --- | --- | --- |
| `detect-object-injection` | 23 | Heuristic warning on `obj[variable]` access in `Exam.jsx`, `attempts.js`, `audit.js`, `domain.js`. Keys come from server-generated question IDs or a fixed whitelist (`audit.js`), and request bodies are screened for operator and prototype keys by `input.js`. Reviewed as false positives; no change. |
| `detect-non-literal-fs-filename` | 3 | `audit.js` (log path from the `AUDIT_LOG_FILE` setting, operator-controlled, not user input) and one test-script check. Accepted. |

**Dependency audit (`npm audit`).** Before: the server had 2 high-severity advisories (`body-parser` below 1.20.9 and
`mongoose` 9.0.0 to 9.12.1: DoS, sanitizeFilter bypasses, prototype-pollution paths). Fixed with `npm audit fix` in `server/`
(body-parser 1.20.8 to 1.20.9, mongoose 9.11.2 to 9.13.2, plus patch updates of mongodb, bson and mquery; no `package.json` change).
After: **0 vulnerabilities in production dependencies** for server and client. The remaining moderate advisories are in
development-only test tooling (jest/glob) and are not shipped. The 137 server tests, the 29 client tests and ESLint pass after the update.
The real-MongoDB integration tests could not be run in the environment that made this change, so the pull request's CI run is the check for that part.
