# Release notes: OEP-2026-13 final submission

Candidate release for tag `v1.0.0`. **No tag exists yet** (the live repository shows no tags or releases).
The consolidated PR #76 was approved by Saikavin-S and merged on 6 Dec 2026 as `e3325ef`, so the tag can be
created on `main` once the completeness pull request is merged.

## Contents
- Online Exam Portal: React client, Express/MongoDB API, Docker/HTTPS Compose, Jenkins pipeline, GitHub Actions wrapper.
- 137 server and 29 client automated tests, 187 typed test cases (`docs/test-cases.xlsx`), 80%+ coverage gates, ESLint clean.
- Final report addendum, editable presentation (`docs/final-submission/final-presentation.pptx`), schedule/Gantt, deviations, maintenance categories, Postman collection.

## Tagging commands (run by a repository owner after merge)
```bash
git checkout main && git pull
git tag -a v1.0.0 -m "OEP-2026-13 final submission"
git push origin v1.0.0
gh release create v1.0.0 --title "OEP-2026-13 final" --notes-file RELEASE_NOTES.md
```
Sprint milestones can be tagged the same way (`sprint-1`, `sprint-2`) on the merge commits that closed each milestone.
