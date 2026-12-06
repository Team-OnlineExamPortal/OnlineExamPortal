# Deviations from the submitted baseline documents

The guidelines require deviations from the submitted SRS, SAD and Test Plan to be documented
and explained at the final demo. This is the consolidated list.

| # | Baseline said | Delivered | Reason / authority |
| --- | --- | --- | --- |
| 1 | Synopsis and SRS project plan proposed **six sprints** | **Two sprints** (Sprint 1: 19-23 Oct, Sprint 2: 26-30 Oct) with testing 2-6 Nov | The sprint count was reduced from six to two **at the professor's request**, matching the course Deliverables Part-2 schedule. Scope was kept; stories were re-assigned to the two milestones (see `final-submission/agile-evidence.md`). |
| 2 | SAD: results stored in a separate `results` collection | One immutable result embedded in the attempt document | Allows atomic finalization on standalone MongoDB without replica-set transactions. Stable `resultId` and owner-scoped result/report endpoints are unchanged. |
| 3 | Faculty as a separate role | Faculty uses the Administrator role | Simplifies RBAC; administrators are provisioned by the seed command, public registration always creates Students. |
| 4 | Contemporaneous sprint videos | Retrospective 61 s and 122 s recordings dated 5 Dec 2026 | Videos were not recorded in the sprint weeks. They are disclosed on screen; faculty decides whether they are accepted. |
| 5 | STP cases TC-01 to TC-29 | Extended to 187 typed cases (UT/IT/ST), see `test-cases.md` and `test-cases.xlsx` | Updated after the sprints per Deliverables Part-3; TC-01..29 remain valid and unchanged. |

README, SRS plan and the Agile text elsewhere in this repository that mention six sprints describe
the original baseline; this file supersedes them.
