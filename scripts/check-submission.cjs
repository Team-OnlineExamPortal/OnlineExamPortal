'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'docs/final-submission');
for (const file of ['OEP-2026-13_Complete_Submission.pdf', 'validation-report.pdf', 'final-presentation.pdf']) {
  const bytes = fs.readFileSync(path.join(directory, file));
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-', 'Invalid PDF: ' + file);
}
assert.equal(fs.readFileSync(path.join(directory, 'field-layouts.xlsx')).subarray(0, 2).toString(), 'PK');
for (const name of ['sprint-1-retrospective', 'sprint-2-retrospective']) {
  const bytes = fs.readFileSync(path.join(root, 'docs/videos', name + '.webm'));
  assert.equal(bytes.subarray(0, 4).toString('hex'), '1a45dfa3', 'Invalid recording: ' + name);
  assert.ok(bytes.length > 100000);
}

for (const rel of ['docs/test-cases.xlsx', 'docs/final-submission/test-cases.xlsx']) {
  assert.equal(fs.readFileSync(path.join(root, rel)).subarray(0, 2).toString(), 'PK', 'Invalid workbook: ' + rel);
}
assert.equal(fs.readFileSync(path.join(directory, 'final-presentation.pptx')).subarray(0, 2).toString(), 'PK', 'Invalid pptx');
assert.equal(fs.readFileSync(path.join(directory, 'OEP-2026-13_Final_Report_Addendum.pdf')).subarray(0, 5).toString(), '%PDF-');
for (const rel of ['docs/deviations.md', 'docs/test-cases.md', 'docs/gantt-and-schedule.md', 'docs/gantt-chart.png', 'docs/static-analysis-report.md', 'docs/postman/OEP.postman_collection.json', 'docs/screenshots/README.md', 'RELEASE_NOTES.md', 'docs/github-evidence.md', 'docs/final-submission/evidence/security-static-scan.json', 'sonar-project.properties']) {
  assert.ok(fs.statSync(path.join(root, rel)).size > 0, 'Missing or empty: ' + rel);
}
const evidence = path.join(directory, 'evidence');
const summary = JSON.parse(fs.readFileSync(path.join(evidence, 'execution-summary.json')));
assert.equal(summary.localTests.server, 137);
assert.equal(summary.localTests.frontend, 29);
assert.equal(summary.localTests.realMongoPassed, 9);
assert.equal(summary.staticAnalysis.errors, 0);
assert.equal(summary.staticAnalysis.warnings, 0);
for (const scope of ['server', 'client']) {
  for (const metric of ['lines', 'statements', 'functions', 'branches']) assert.ok(summary.coverage[scope][metric].pct >= 80);
}
const backlog = JSON.parse(fs.readFileSync(path.join(evidence, 'backlog.json')));
assert.equal(backlog.items.length, 27);
assert.ok(backlog.items.every((item) => item.assignees.length && item.storyPoints > 0 && item.milestone));
assert.equal(JSON.parse(fs.readFileSync(path.join(evidence, 'security-validation.json'))).passed, true);
console.log('Submission files, safe evidence, coverage thresholds, backlog fields and video containers verified. Human review/acceptance remains separate.');
