# Final submission package

Prepared **5 December 2026** against the supplied Level 3 reference ZIP.
The canonical source checkout is the repository root containing this directory.
The older OnlineExamPortal-Team13 folder is a separate starter copy and is not the
validated release described here.

## Read and present

- **[Complete delivery ZIP](OEP-2026-13_Final_Delivery_2026-12-05.zip)**: tracked
  source and submission files at revision `1b8696202e69eecda644f7bfecb385644479b9a1`.
  SHA-256: `87858401f287c3c2c10ace7e58018991875d2dfc7ec4661bcbb60c50298b0ecd`.
  The archive excludes local secrets, database files and installed dependencies.

- **OEP-2026-13_Complete_Submission.pdf**: consolidated submission with the current
  release summary, original synopsis/SRS/design/planned STP, executed STP addendum,
  test reports, maintenance and verified Agile evidence. Older planned/approval
  labels remain in the preserved baseline; current execution and pending acceptance
  are stated in the addenda.
- **final-presentation.pdf**: eleven-slide presentation matching the editable
  [saved presentation](page://page_7126e4631640819198dfcc478693a9ba).
- **validation-report.pdf**: fresh unit/integration/static-analysis/coverage report
  and deployed system/security evidence, with dates and source revisions.
- **agile-evidence.md**: verified public backlog, story points, sprint assignments,
  contribution history and an actual historical review.
- **field-layouts.xlsx**: schema field types, required flags, length/constraints and
  report requirements, taken from the implemented models and APIs.
- **evidence/**: safe raw text/JSON reports and contribution/backlog snapshots.
- **../videos/**: one-minute and two-minute retrospective working-product videos,
  visibly dated 5 December 2026. They do not reconstruct historical sprint timing.
- **../demo-plan.md**: fifteen-minute live demonstration and code explanation plan.
- **../requirements-traceability.md**, **../security-validation-plan.md** and
  **../maintenance-plan.md**: current implementation, security and operations detail.

## Added 6 December 2026 (completeness pass)

- **OEP-2026-13_Final_Report_Addendum.pdf**: validation areas, defect summary, captioned figures, maintenance categories, conclusion, limitations and future work.
- **final-presentation.pptx** (editable, 13 slides) and a text-bearing `final-presentation.pdf`.
- **test-cases.xlsx** / [../test-cases.md](../test-cases.md): 187 typed Unit/Integration/System cases, at least 8 per functional requirement, with actual results.
- [../github-evidence.md](../github-evidence.md) (live GitHub facts read on 6 Dec), [../deviations.md](../deviations.md) (six sprints reduced to two at the professor's request), [../gantt-and-schedule.md](../gantt-and-schedule.md), [../static-analysis-report.md](../static-analysis-report.md), [../postman/](../postman/README.md), [../screenshots/README.md](../screenshots/README.md), `../../RELEASE_NOTES.md`.

## Release and acceptance

The consolidated pull request #76 preserved the original feature history. It was approved
by teammate Saikavin-S and merged to main on 6 December 2026 (merge commit `e3325ef`). Closed
earlier PRs #59-#74 did not merge their work into main; #76 carried it. Live facts are in
[../github-evidence.md](../github-evidence.md).

The test load and two-minute availability measurement have recorded passing probe
results. Faculty/team acceptance of their representative environment/window remains
pending. Retrospective recordings require faculty acceptance if historical sprint
videos were mandatory at the original dates. Production retention, certificates,
database security and backup policy also require institutional decisions.

The public project board was verified read-only on 5 December. The connected token
cannot inspect or change its private workflow settings. Public Done status alone
does not establish that an associated closed pull request was merged.

No human signatures, old sprint dates, code-review approvals or long-term uptime
claims have been invented. This package completes the preparable materials and
explicitly records the human acceptance boundary.

Run `node scripts/check-submission.cjs` to verify required files and evidence
consistency. The complete CI pipeline independently reruns application validation.
