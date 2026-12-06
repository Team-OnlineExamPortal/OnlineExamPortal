# Test case document (updated after Sprint 1 and Sprint 2)

Generated 2026-12-06. Companion spreadsheet: [`test-cases.xlsx`](test-cases.xlsx). These cases extend the baseline STP (TC-01 to TC-29, see [stp-execution.md](stp-execution.md)).

**187 cases: 185 PASS, 2 PENDING (acceptance), 0 FAIL.** Each functional requirement has at least 8 cases across Unit, Integration and System levels.

| Requirement | Cases |
|---|---|
| FR-001 | 12 |
| FR-002 | 10 |
| FR-003 | 10 |
| FR-004 | 10 |
| FR-005 | 10 |
| FR-006 | 11 |
| FR-007 | 10 |
| FR-008 | 10 |
| FR-009 | 11 |
| FR-010 | 9 |
| FR-011 | 9 |
| FR-012 | 10 |
| FR-013 | 9 |
| FR-014 | 9 |
| FR-015 | 8 |
| NFR-001 | 4 |
| NFR-002 | 2 |
| NFR-003 | 1 |
| NFR-004 | 3 |
| NFR-005 | 1 |
| NFR-006 | 2 |
| SEC-001 | 1 |
| SEC-002 | 1 |
| SEC-003 | 5 |
| SEC-004 | 5 |
| SEC-005 | 7 |
| SEC-006 | 7 |

Basis of results: cases tagged *re-run* were executed on 2026-12-06 (server 137 and client 29 tests passed). Cases tagged *recorded* use the 2026-11-20 Jenkins/Docker and real-MongoDB runs stored in `docs/final-submission/evidence/`; they were not re-executed because no MongoDB/Docker daemon was available when this document was generated.

## Cases

| ID | Req | Type | Description | Expected | Result | Basis |
|---|---|---|---|---|---|---|
| IT-FR-001-01 | FR-001 | IT | Register a unique student | 201 and userId returned | PASS | re-run |
| IT-FR-001-02 | FR-001 | IT | Client-supplied role is ignored at registration | Account created as Student only | PASS | re-run |
| IT-FR-001-03 | FR-001 | IT | Duplicate email rejected | 409 conflict | PASS | re-run |
| IT-FR-001-04 | FR-001 | IT | Too-short password rejected | 400 validation error | PASS | re-run |
| IT-FR-001-05 | FR-001 | IT | Malformed email rejected | 400 validation error | PASS | re-run |
| IT-FR-001-06 | FR-001 | IT | Over-long password rejected (boundary) | 400 validation error | PASS | re-run |
| IT-FR-001-07 | FR-001 | IT | Valid login returns token and role | 200 with token and role | PASS | re-run |
| IT-FR-001-08 | FR-001 | IT | Wrong password gives 401 and is audited | 401; audit entry written | PASS | re-run |
| IT-FR-001-09 | FR-001 | IT | Unknown email indistinguishable from wrong password | Same 401 as wrong password | PASS | re-run |
| IT-FR-001-10 | FR-001 | IT | Disabled account cannot log in | Login refused | PASS | re-run |
| IT-FR-001-11 | FR-001 | IT | NoSQL operator injection in login rejected | 400, no query bypass | PASS | re-run |
| ST-FR-001-01 | FR-001 | ST | Register, restore profile and logout in the UI | Profile restored; session cleared on logout | PASS | re-run |
| IT-FR-002-01 | FR-002 | IT | Student token on admin API is forbidden | Student 403; admin 200 | PASS | re-run |
| IT-FR-002-02 | FR-002 | IT | Missing token is unauthenticated | 401 | PASS | re-run |
| IT-FR-002-03 | FR-002 | IT | Role read from database, not token claim | 403 (DB role wins) | PASS | re-run |
| IT-FR-002-04 | FR-002 | IT | /auth/me returns user without hash | User profile, no password hash | PASS | re-run |
| IT-FR-002-05 | FR-002 | IT | Student directory and schedule are admin-only | Admin sees safe fields only; student denied | PASS | re-run |
| IT-FR-002-06 | FR-002 | IT | Question bank requires administrator | 403 for non-admin | PASS | re-run |
| IT-FR-002-07 | FR-002 | IT | Student cannot create exams | 403 Forbidden | PASS | re-run |
| IT-FR-002-08 | FR-002 | IT | Administrator cannot start an attempt | 403 FORBIDDEN | PASS | re-run |
| ST-FR-002-01 | FR-002 | ST | Administrator login opens admin workspace | Admin workspace rendered | PASS | re-run |
| ST-FR-002-02 | FR-002 | ST | Deployed: student cannot list/mutate protected data | All forbidden calls refused | PASS | recorded |
| IT-FR-003-01 | FR-003 | IT | Create, filter, edit and disable a question | Changes persist; fixed DB fields only | PASS | re-run |
| IT-FR-003-02 | FR-003 | IT | Invalid question data / missing IDs rejected | 400 / 404, no change | PASS | re-run |
| UT-FR-003-01 | FR-003 | UT | Disabled question (flag) excluded from selection | Disabled item never selected | PASS | re-run |
| UT-FR-003-02 | FR-003 | UT | Disabled question (status) excluded from selection | Disabled item never selected | PASS | re-run |
| ST-FR-003-01 | FR-003 | ST | Edit/disable question and schedule exam in UI | All actions succeed in UI | PASS | re-run |
| ST-FR-003-02 | FR-003 | ST | API validation failure keeps entered question | Error shown; form keeps input | PASS | re-run |
| ST-FR-003-03 | FR-003 | ST | Create question, remove option, cancel edit | Safe option removal; edit cancelled | PASS | re-run |
| IT-FR-003-03 | FR-003 | IT | Grading snapshot survives bank changes | Score unaffected by bank edits | PASS | recorded |
| ST-FR-003-04 | FR-003 | ST | Deployed: student cannot mutate questions | Mutation refused | PASS | recorded |
| ST-FR-003-05 | FR-003 | ST | Deployed question lifecycle | Lifecycle succeeds | PASS | recorded |
| IT-FR-004-01 | FR-004 | IT | Admin creates exam with valid input | 201 created | PASS | re-run |
| IT-FR-004-02 | FR-004 | IT | Unauthenticated exam creation rejected | 401 UNAUTHENTICATED | PASS | re-run |
| IT-FR-004-03 | FR-004 | IT | Start time not before end time | 400 INVALID_WINDOW | PASS | re-run |
| IT-FR-004-04 | FR-004 | IT | Non-positive duration/question count | 400 | PASS | re-run |
| IT-FR-004-05 | FR-004 | IT | Category with too few active questions | 400 INSUFFICIENT_QUESTIONS | PASS | re-run |
| IT-FR-004-06 | FR-004 | IT | NoSQL object in title/category rejected | 400 | PASS | re-run |
| IT-FR-004-07 | FR-004 | IT | null startTime not coerced to 1970 | 400 VALIDATION_ERROR | PASS | re-run |
| IT-FR-004-08 | FR-004 | IT | Non-string/empty dates rejected | 400 | PASS | re-run |
| UT-FR-004-01 | FR-004 | UT | validateExamInput rejects null body | Validation error | PASS | re-run |
| ST-FR-004-01 | FR-004 | ST | Schedule exam through admin UI | Exam scheduled | PASS | re-run |
| UT-FR-005-01 | FR-005 | UT | Selects the requested number of questions | Exactly n returned | PASS | re-run |
| UT-FR-005-02 | FR-005 | UT | Pool smaller than request | INSUFFICIENT_QUESTIONS | PASS | re-run |
| UT-FR-005-03 | FR-005 | UT | Pool large but mostly disabled | INSUFFICIENT_QUESTIONS | PASS | re-run |
| UT-FR-005-04 | FR-005 | UT | Strict input validation | Rejected | PASS | re-run |
| UT-FR-005-05 | FR-005 | UT | Source pool is not mutated | Original unchanged | PASS | re-run |
| UT-FR-005-06 | FR-005 | UT | Option shuffling enabled | Options reordered, same set | PASS | re-run |
| UT-FR-005-07 | FR-005 | UT | Selections differ across invocations | Randomised selections | PASS | re-run |
| UT-FR-005-08 | FR-005 | UT | Deterministic shuffle with injected RNG | Predictable permutation | PASS | re-run |
| UT-FR-005-09 | FR-005 | UT | Shuffle edge cases (empty, single) | Handled correctly | PASS | re-run |
| UT-FR-005-10 | FR-005 | UT | Invalid RNG output rejected | Error | PASS | re-run |
| IT-FR-006-01 | FR-006 | IT | Only open exams listed to students | Only open exam returned | PASS | re-run |
| IT-FR-006-02 | FR-006 | IT | Client clock cannot widen window | Server clock used | PASS | re-run |
| IT-FR-006-03 | FR-006 | IT | Listing exposes no questions/answers | No question/answer fields | PASS | re-run |
| IT-FR-006-04 | FR-006 | IT | Unauthenticated listing rejected | 401 | PASS | re-run |
| UT-FR-006-01 | FR-006 | UT | isExamOpen respects bounds | Correct boolean | PASS | re-run |
| IT-FR-006-05 | FR-006 | IT | Exam metadata for valid ID | Metadata returned | PASS | re-run |
| IT-FR-006-06 | FR-006 | IT | Unknown exam ID gives 404 | 404 | PASS | re-run |
| IT-FR-006-07 | FR-006 | IT | Malformed ID never causes 500 | 404 NOT_FOUND | PASS | re-run |
| IT-FR-006-08 | FR-006 | IT | Start before window blocked | 403 EXAM_NOT_ACTIVE | PASS | re-run |
| IT-FR-006-09 | FR-006 | IT | Start after window blocked | 403 EXAM_NOT_ACTIVE | PASS | re-run |
| ST-FR-006-01 | FR-006 | ST | Dashboard recovers after load failure / empty list | Recovered; empty state shown | PASS | re-run |
| IT-FR-007-01 | FR-007 | IT | Start timed attempt | 201 with server deadline | PASS | re-run |
| IT-FR-007-02 | FR-007 | IT | Deadline capped by remaining window | Deadline = window end | PASS | re-run |
| IT-FR-007-03 | FR-007 | IT | Attempt state returns remaining time | Details and remaining time | PASS | re-run |
| IT-FR-007-04 | FR-007 | IT | Answer after expiry rejected | 409 ATTEMPT_EXPIRED | PASS | re-run |
| IT-FR-007-05 | FR-007 | IT | New attempt allowed after previous expired | Allowed | PASS | re-run |
| IT-FR-007-06 | FR-007 | IT | Elapsed deadline auto-submits | 200 autoSubmitted:true | PASS | re-run |
| ST-FR-007-01 | FR-007 | ST | UI auto-submits server-expired attempt | Submitted without prompt | PASS | re-run |
| UT-FR-007-01 | FR-007 | UT | Deadline sweep only picks overdue active attempts | Only overdue active finalized; continues after failure | PASS | re-run |
| IT-FR-007-07 | FR-007 | IT | Deadline sweep finalizes without browser | Attempt finalized | PASS | recorded |
| UT-FR-007-02 | FR-007 | UT | Sweep worker recovers after query failure | Recovers; stop halts | PASS | re-run |
| IT-FR-008-01 | FR-008 | IT | Review flag saved without altering answer | Answer unchanged, flag set | PASS | re-run |
| IT-FR-008-02 | FR-008 | IT | Unanswered question can be flagged | Flag retained | PASS | re-run |
| IT-FR-008-03 | FR-008 | IT | Review flag toggles on/off | Answer preserved | PASS | re-run |
| IT-FR-008-04 | FR-008 | IT | Mixed navigation state preserved | All states retained | PASS | re-run |
| IT-FR-008-05 | FR-008 | IT | Invalid option/review values never persist | Stored answers unchanged | PASS | recorded |
| ST-FR-008-01 | FR-008 | ST | Full journey: navigate, save, review, submit, history | Journey completes | PASS | re-run |
| UT-FR-008-01 | FR-008 | UT | API client answer/review contract | Matches handoff contract | PASS | re-run |
| ST-FR-008-02 | FR-008 | ST | Reload restores active attempt | Same attempt restored | PASS | re-run |
| IT-FR-008-06 | FR-008 | IT | Reconnect restores full attempt state | No data loss | PASS | re-run |
| ST-FR-008-03 | FR-008 | ST | Deployed: attempt, answer save and reconnect | Passes | PASS | recorded |
| IT-FR-009-01 | FR-009 | IT | Save an answer | 200 | PASS | re-run |
| IT-FR-009-02 | FR-009 | IT | Multiple questions saved independently | Both stored | PASS | re-run |
| IT-FR-009-03 | FR-009 | IT | Last write wins | B stored | PASS | re-run |
| IT-FR-009-04 | FR-009 | IT | Null option clears answer | Answer cleared | PASS | re-run |
| IT-FR-009-05 | FR-009 | IT | Other student cannot save | 403 | PASS | re-run |
| IT-FR-009-06 | FR-009 | IT | Foreign questionId rejected | 400 VALIDATION_ERROR | PASS | re-run |
| IT-FR-009-07 | FR-009 | IT | Save after submit rejected | 409 ATTEMPT_CLOSED | PASS | re-run |
| IT-FR-009-08 | FR-009 | IT | Offline retry queue replayed | Merged on server | PASS | re-run |
| ST-FR-009-01 | FR-009 | ST | Failed save persisted locally and retried | Answer retried and saved | PASS | re-run |
| ST-FR-009-02 | FR-009 | ST | Newest answer wins; submit waits for in-flight save | Newest answer submitted | PASS | re-run |
| IT-FR-009-09 | FR-009 | IT | Concurrent save and submit | Winning committed state preserved | PASS | recorded |
| IT-FR-010-01 | FR-010 | IT | Explicit submit records submittedAt | 200, status submitted | PASS | re-run |
| IT-FR-010-02 | FR-010 | IT | Duplicate submit is idempotent | 200, same result | PASS | re-run |
| IT-FR-010-03 | FR-010 | IT | Submitted attempt is locked | 409 ATTEMPT_CLOSED | PASS | re-run |
| IT-FR-010-04 | FR-010 | IT | Read after deadline finalizes and scores | Finalized and scored | PASS | re-run |
| IT-FR-010-05 | FR-010 | IT | Other student cannot submit | 403 | PASS | re-run |
| IT-FR-010-06 | FR-010 | IT | Submit unknown attempt | 404 | PASS | re-run |
| ST-FR-010-01 | FR-010 | ST | Cancelled confirmation does not submit | No submit call | PASS | re-run |
| IT-FR-010-07 | FR-010 | IT | Overdue read persists final score | Score persisted; later writes rejected | PASS | recorded |
| IT-FR-010-08 | FR-010 | IT | Deadline finalization without browser | Finalized | PASS | recorded |
| IT-FR-011-01 | FR-011 | IT | Second active attempt rejected | 409 ACTIVE_ATTEMPT_EXISTS | PASS | re-run |
| IT-FR-011-02 | FR-011 | IT | Different students may attempt same exam | Both allowed | PASS | re-run |
| IT-FR-011-03 | FR-011 | IT | Same student, different exam allowed | Both allowed | PASS | re-run |
| IT-FR-011-04 | FR-011 | IT | Reconnect does not create duplicate attempt | No duplicate | PASS | re-run |
| ST-FR-011-01 | FR-011 | ST | Reload does not create second attempt | Original restored | PASS | re-run |
| IT-FR-011-05 | FR-011 | IT | Unauthenticated start rejected | 401 | PASS | re-run |
| IT-FR-011-06 | FR-011 | IT | Unknown exam on start | 404 | PASS | re-run |
| IT-FR-011-07 | FR-011 | IT | Malformed attempt ID safe | 404 not 500 | PASS | re-run |
| ST-FR-011-02 | FR-011 | ST | Start failure shown, no empty exam opened | Error displayed | PASS | re-run |
| UT-FR-012-01 | FR-012 | UT | Score correct/wrong/unanswered | Correct only counted | PASS | re-run |
| UT-FR-012-02 | FR-012 | UT | Configurable negative marking | Penalty applied | PASS | re-run |
| UT-FR-012-03 | FR-012 | UT | Invalid option counted incorrect | Incorrect; score may be negative | PASS | re-run |
| UT-FR-012-04 | FR-012 | UT | Empty/null/alt-id inputs | Handled | PASS | re-run |
| UT-FR-012-05 | FR-012 | UT | Config validation | Rejected | PASS | re-run |
| IT-FR-012-01 | FR-012 | IT | Immutable private keys used | Correct/wrong/unanswered scored | PASS | re-run |
| IT-FR-012-02 | FR-012 | IT | Legacy attempt graded; changed order refused | Graded / refused | PASS | re-run |
| IT-FR-012-03 | FR-012 | IT | Answer key never in attempt payload | No correctOption | PASS | re-run |
| IT-FR-012-04 | FR-012 | IT | Failed grading leaves attempt retryable | No partial result | PASS | recorded |
| IT-FR-012-05 | FR-012 | IT | Snapshot grading survives bank change | Score unchanged | PASS | recorded |
| IT-FR-013-01 | FR-013 | IT | One result under concurrent submissions | Single result ID; later saves blocked | PASS | recorded |
| IT-FR-013-02 | FR-013 | IT | Failed grading leaves no partial result | Retryable | PASS | recorded |
| IT-FR-013-03 | FR-013 | IT | Backfill preserves submission time | submittedAt unchanged | PASS | recorded |
| IT-FR-013-04 | FR-013 | IT | Concurrent save/submit consistent | Winning state kept | PASS | recorded |
| IT-FR-013-05 | FR-013 | IT | Overdue read persists final score | Persisted | PASS | recorded |
| IT-FR-013-06 | FR-013 | IT | Duplicate submit retains one result | Same result | PASS | re-run |
| IT-FR-013-07 | FR-013 | IT | Result locks attempt | 409 | PASS | re-run |
| ST-FR-013-01 | FR-013 | ST | Deployed: immutable submission/scoring | Passes | PASS | recorded |
| ST-FR-013-02 | FR-013 | ST | Deployed: final result resists later writes | Passes | PASS | recorded |
| IT-FR-014-01 | FR-014 | IT | Owner history; other student gets 404 | Owner sees; other 404 | PASS | recorded |
| IT-FR-014-02 | FR-014 | IT | History finalizes overdue; strangers cannot submit | Overdue scored | PASS | recorded |
| IT-FR-014-03 | FR-014 | IT | Other student cannot read attempt | 403 | PASS | re-run |
| IT-FR-014-04 | FR-014 | IT | Owner reads own attempt | Details | PASS | re-run |
| ST-FR-014-01 | FR-014 | ST | History appears after submission | Result listed | PASS | re-run |
| ST-FR-014-02 | FR-014 | ST | History load failure shown honestly | Error, no fabricated rows | PASS | re-run |
| ST-FR-014-03 | FR-014 | ST | Empty/incomplete history rows handled | No crash | PASS | re-run |
| ST-FR-014-04 | FR-014 | ST | Deployed history check | Passes | PASS | recorded |
| ST-FR-014-05 | FR-014 | ST | Deployed: cross-owner results denied | Denied | PASS | recorded |
| IT-FR-015-01 | FR-015 | IT | Exam and student reports agree with stored score; student gets 403 | Counts/scores match; student 403 | PASS | recorded |
| ST-FR-015-01 | FR-015 | ST | Report displayed in admin UI | Rows displayed | PASS | re-run |
| ST-FR-015-02 | FR-015 | ST | Empty report invents no averages | No fabricated numbers | PASS | re-run |
| IT-FR-015-02 | FR-015 | IT | Admin-only directory/schedule projections | Safe fields; students denied | PASS | re-run |
| UT-FR-015-01 | FR-015 | UT | API client admin operations encode identifiers | Encoded IDs, stable contract | PASS | re-run |
| ST-FR-015-03 | FR-015 | ST | Deployed report check | Passes | PASS | recorded |
| ST-FR-015-04 | FR-015 | ST | Deployed: students cannot list protected data | Denied | PASS | recorded |
| ST-FR-015-05 | FR-015 | ST | Admin login lands in workspace with reports | Workspace shown | PASS | re-run |
| UT-NFR-001-01 | NFR-001 | UT | Percentile helper nearest-rank | Correct, input unmutated | PASS | re-run |
| UT-NFR-001-02 | NFR-001 | UT | No samples yields null | null | PASS | re-run |
| UT-NFR-001-03 | NFR-001 | UT | Invalid percentile/latency rejected | Error | PASS | re-run |
| ST-NFR-001-01 | NFR-001 | ST | Deployed load: p95 <= 500 ms | p95 46.44 ms over 20,438 requests (target 500 ms) | PENDING | recorded |
| UT-NFR-002-01 | NFR-002 | UT | Readiness fails when DB down | Unavailable | PASS | re-run |
| ST-NFR-002-01 | NFR-002 | ST | Availability samples >= 99.9% | 60/60 available | PENDING | recorded |
| ST-NFR-003-01 | NFR-003 | ST | Start exam within 3 clicks | One click | PASS | re-run |
| IT-NFR-004-01 | NFR-004 | IT | State restored after reconnect | Restored | PASS | re-run |
| IT-NFR-004-02 | NFR-004 | IT | Finalized attempt restored after deadline | Final state shown | PASS | re-run |
| ST-NFR-004-01 | NFR-004 | ST | Offline answer retried after reconnect | Saved | PASS | re-run |
| UT-NFR-005-01 | NFR-005 | UT | Domain coverage >= 80% | 100% lines / 96.46% branches | PASS | re-run |
| UT-NFR-006-01 | NFR-006 | UT | domain.js imports no Express/Mongoose | No framework import | PASS | re-run |
| UT-NFR-006-02 | NFR-006 | UT | Runs with Express/Mongoose blocked | Selection and scoring still run | PASS | re-run |
| IT-SEC-001-01 | SEC-001 | IT | Stored credential is a bcrypt hash | Hash, no plaintext | PASS | re-run |
| ST-SEC-002-01 | SEC-002 | ST | Public registration cannot grant admin (deployed) | Remain Student | PASS | recorded |
| IT-SEC-003-01 | SEC-003 | IT | Operator keys rejected in JSON and query | Rejected | PASS | re-run |
| IT-SEC-003-02 | SEC-003 | IT | Normal query passes; nosniff header | Allowed | PASS | re-run |
| IT-SEC-003-03 | SEC-003 | IT | Non-boolean marking flag rejected | Rejected | PASS | re-run |
| ST-SEC-003-01 | SEC-003 | ST | Seeded operator/prototype fuzz (deployed) | Rejected safely | PASS | recorded |
| ST-SEC-003-02 | SEC-003 | ST | HTML-like question text rendered as text | Inert text | PASS | re-run |
| IT-SEC-004-01 | SEC-004 | IT | Expired token -> 401 and audited | 401 TOKEN_EXPIRED | PASS | re-run |
| IT-SEC-004-02 | SEC-004 | IT | Garbage / wrong-secret token | 401 | PASS | re-run |
| IT-SEC-004-03 | SEC-004 | IT | alg=none rejected | Rejected | PASS | re-run |
| IT-SEC-004-04 | SEC-004 | IT | Disabled user token rejected | Rejected | PASS | re-run |
| IT-SEC-004-05 | SEC-004 | IT | Tokens carry expiry | exp present | PASS | re-run |
| IT-SEC-005-01 | SEC-005 | IT | Questions denied with no active attempt | 403 | PASS | re-run |
| IT-SEC-005-02 | SEC-005 | IT | Owner gets questions without answer keys | 200 no keys | PASS | re-run |
| IT-SEC-005-03 | SEC-005 | IT | Other student denied questions | 403 | PASS | re-run |
| IT-SEC-005-04 | SEC-005 | IT | Submitted attempt questions denied | 403 | PASS | re-run |
| IT-SEC-005-05 | SEC-005 | IT | Expired attempt questions denied | 403 | PASS | re-run |
| IT-SEC-005-06 | SEC-005 | IT | Admin cannot fetch student questions | 403 | PASS | re-run |
| ST-SEC-005-01 | SEC-005 | ST | Deployed: answer keys private | Passes | PASS | recorded |
| UT-SEC-006-01 | SEC-006 | UT | Audit whitelist drops secrets/query strings | Only whitelisted fields | PASS | re-run |
| UT-SEC-006-02 | SEC-006 | UT | Redacted persistence and async failure report | Redacted; failures reported | PASS | re-run |
| UT-SEC-006-03 | SEC-006 | UT | Synchronous FS failure does not crash request | Request survives | PASS | re-run |
| IT-SEC-006-01 | SEC-006 | IT | Repeated forbidden calls each audited | One entry per denial, no secrets | PASS | re-run |
| UT-SEC-006-04 | SEC-006 | UT | Ownership/role denial logged exactly once | One log each, no bodies | PASS | re-run |
| IT-SEC-006-02 | SEC-006 | IT | Errors hide internals | Safe structured response | PASS | re-run |
| IT-SEC-006-03 | SEC-006 | IT | Malformed/oversized JSON safe error | 400/413 structured | PASS | re-run |
