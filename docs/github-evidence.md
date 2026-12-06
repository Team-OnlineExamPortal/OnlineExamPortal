# Live GitHub evidence (captured 6 December 2026)

Source: the public pages of `Team-OnlineExamPortal/OnlineExamPortal`, read on 6 Dec 2026 (about 21:50 IST)
with a script (`scripts/capture-github-evidence.cjs`). GitHub's stylesheet and scripts are not reachable from
the environment that produced this file, so the figures below are **text facts read from the live pages, not
screenshots**. Take screenshots of the same URLs in a normal browser and add them to `docs/screenshots/` as Fig. 16 onward
(suggested list at the end).

Project board: <https://github.com/orgs/Team-OnlineExamPortal/projects/1> ("OEP-2026-13 Backlog"). The board is rendered
by JavaScript, so its cards could not be read here. Its contents are recorded in `final-submission/evidence/backlog.json`
and `final-submission/agile-evidence.md` (27 stories with points, assignees and sprint).

## Repository state

| Item | Observed |
| --- | --- |
| Default branch | `main`, 95 commits at capture; tip `e3325ef` = merge of PR #76 on 6 Dec 2026 |
| Pull requests | 40 closed, 0 open. **31 merged** (#28 to #57, and #76); 9 closed without merging (#59, #61, #63, #65, #67, #69, #71, #73, #74) |
| Merged PRs by author | samarthkotian 11, Samrudh7-0045 9, Saikavin-S 8, satyamgoyal06 3 |
| Issues | 36, all closed, 0 open |
| Milestones | Sprint 1: due 23 Oct 2026, 13 of 13 issues closed. Sprint 2: due 30 Oct 2026, 15 of 15 closed |
| Branches | feature, fix, docs and test branches per issue (for example `feat/fr-009-auto-save-answers`, `feat/sec-006-audit-log`) |
| Tags and releases | **None** ("There aren't any releases here") |

## Code review evidence

- **PR #76** "release: consolidate the complete Level 3 implementation and submission": opened by samarthkotian (5 Dec), **approved by Saikavin-S on 6 Dec 2026**, merged by Saikavin-S as merge commit `e3325ef`, 22 commits preserved, "1 check passed".
- **PR #57** (NFR-004, by Samrudh7-0045): approved by Saikavin-S on 19 Nov 2026 and merged.
- Several other merged PRs show a review count of 1 in the PR list (for example #44, #45, #46, #52-#55).

## CI evidence (GitHub Actions workflow "Project validation", which runs the Jenkinsfile in a real Jenkins container)

| Run | Trigger | Result | Duration |
| --- | --- | --- | --- |
| [44678707349](https://github.com/Team-OnlineExamPortal/OnlineExamPortal/actions/runs/44678707349) (#11) | PR #69, 20 Nov 2026 | Success | 4 m 18 s |
| [44694075818](https://github.com/Team-OnlineExamPortal/OnlineExamPortal/actions/runs/44694075818) (#17) | PR #74, 20 Nov 2026 | Success | 4 m 12 s |
| [47501401860](https://github.com/Team-OnlineExamPortal/OnlineExamPortal/actions/runs/47501401860) (#18) | PR #76, 5 Dec 2026 | Success | 4 m 14 s |

Each run uploads a `project-validation-evidence` artifact. Log text needs a GitHub sign-in, so it is not copied here.
Download the artifact from the run page and keep it with `final-submission/evidence/` if the evaluators want the raw Jenkins log.

## Suggested screenshots to add (about 5 minutes in a browser)

1. Project board (board view, then table view showing Story points and Assignees)
2. Pull requests list (closed, 31 merged)
3. PR #76 conversation showing "Saikavin-S approved these changes" and "merged"
4. Actions run 47501401860 summary (green) and its `project-validation-evidence` artifact
5. Commits page on `main` and Insights > Contributors
6. Milestones page showing Sprint 1 and Sprint 2 at 100%
