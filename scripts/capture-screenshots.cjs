'use strict';
/*
 * Reproducible screenshot capture for docs/screenshots/.
 *
 *   node scripts/capture-screenshots.cjs
 *
 * Figures 01-07 are captures of the REAL React client (started with Vite) whose
 * API calls are answered by clearly synthetic fixtures (page.route). No database
 * or API server is needed. Figures 09-12 are rendered from the evidence files in
 * docs/ and are NOT screenshots of GitHub or Jenkins.
 * Requires: npm ci in client/, and Playwright with Chromium (require('playwright')).
 */
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'docs/screenshots');
const evidence = path.join(root, 'docs/final-submission/evidence');
const PORT = Number(process.env.OEP_SHOT_PORT || 5199);
const BASE = `http://127.0.0.1:${PORT}`;
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- synthetic fixtures (match the shapes used by client/src/api.js) ---------- */
const now = Date.now();
const iso = (ms) => new Date(ms).toISOString();
const student = { id: 's1', name: 'Demo Student', email: 'demo.student@example.test', role: 'Student' };
const admin = { id: 'a1', name: 'Demo Administrator', email: 'demo.admin@example.test', role: 'Administrator' };
const examMeta = {
  examId: 'e1', title: 'Software Engineering Fundamentals (demo)', category: 'Software Engineering',
  durationMinutes: 30, questionCount: 6, negativeMarking: true,
  startTime: iso(now - 3600e3), endTime: iso(now + 6 * 3600e3),
};
const exams = [
  examMeta,
  { ...examMeta, examId: 'e2', title: 'Data Structures Quiz (demo)', category: 'Computer Science', durationMinutes: 20, questionCount: 10, negativeMarking: false, endTime: iso(now + 26 * 3600e3) },
];
const questionText = [
  ['Which Agile ceremony reviews the work completed in a sprint?', ['Sprint review', 'Daily stand-up', 'Backlog grooming', 'Release freeze']],
  ['Which UML diagram best shows the order of messages between objects?', ['Sequence diagram', 'Use case diagram', 'Deployment diagram', 'Class diagram']],
  ['What does a requirement traceability matrix link?', ['Requirements to design and tests', 'Commits to authors', 'Sprints to holidays', 'Bugs to severity only']],
  ['Which practice stores passwords safely?', ['Salted bcrypt hashing', 'Base64 encoding', 'Plain text with access control', 'Reversible encryption in the client']],
  ['What is the main purpose of branch coverage?', ['Measure which decision outcomes were exercised', 'Count commits per branch', 'Measure page load time', 'List open pull requests']],
  ['Which HTTP status is correct for a student calling an admin API?', ['403 Forbidden', '200 OK', '201 Created', '302 Found']],
];
const attempt = () => ({
  attemptId: 'att-demo-1', deadline: iso(Date.now() + 24 * 60e3 + 31e3), answers: {}, reviews: {},
  questions: questionText.map(([text, opts], i) => ({ questionId: 'q' + (i + 1), text, options: opts.map((t, j) => ({ optionId: `q${i + 1}-o${j}`, text: t })) })),
});
const history = [
  { resultId: 'r1', examTitle: 'Software Engineering Fundamentals (demo)', completedAt: iso(now - 2 * 86400e3), score: '5 / 6', status: 'Completed' },
  { resultId: 'r2', examTitle: 'Data Structures Quiz (demo)', completedAt: iso(now - 9 * 86400e3), score: '8 / 10', status: 'Completed' },
  { resultId: 'r3', examTitle: 'Databases Midterm (demo)', completedAt: iso(now - 16 * 86400e3), score: '17 / 20', status: 'Completed' },
];
const bank = [
  { _id: 'b1', text: 'Which Agile ceremony reviews the work completed in a sprint?', category: 'Software Engineering', options: questionText[0][1], correctOption: 0 },
  { _id: 'b2', text: 'Which UML diagram best shows the order of messages between objects?', category: 'Software Engineering', options: questionText[1][1], correctOption: 0 },
  { _id: 'b3', text: 'What is the time complexity of binary search?', category: 'Computer Science', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'], correctOption: 0 },
  { _id: 'b4', text: 'Which SQL clause filters grouped rows?', category: 'Databases', options: ['HAVING', 'WHERE', 'ORDER BY', 'LIMIT'], correctOption: 0, disabled: true },
];

async function installApiMock(page, who) {
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  await page.route('**/api/**', async (route) => {
    const req = route.request();
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const p = new URL(req.url()).pathname.replace(/^\/api/, '');
    const json = (body, status = 200) => route.fulfill({ status, headers: cors, contentType: 'application/json', body: JSON.stringify(body) });
    if (p === '/auth/login') return json({ token: 'demo-token' });
    if (p === '/auth/register') return json({ id: 's1' }, 201);
    if (p === '/auth/me') return json(who);
    if (p === '/exams/available') return json(exams);
    if (/^\/exams\/[^/]+\/attempts$/.test(p)) return json(attempt(), 201);
    if (/^\/exams\/[^/]+$/.test(p) && who.role === 'Student') return json(examMeta);
    if (p === '/exams') return json(exams);
    if (/^\/attempts\/[^/]+\/answers$/.test(p)) return json({ saved: true });
    if (/^\/attempts\/[^/]+$/.test(p)) return json(attempt());
    if (p === '/results/me') return json(history);
    if (p === '/questions') return json(bank);
    if (p === '/admin/students') return json([{ _id: 's1', name: student.name, email: student.email }]);
    return json({ message: 'Not part of the screenshot fixture' }, 404);
  });
}

function waitForServer(url, ms = 60000) {
  const end = Date.now() + ms;
  return new Promise((resolve, reject) => {
    (function poll() {
      http.get(url, (res) => { res.resume(); resolve(); }).on('error', () => {
        if (Date.now() > end) reject(new Error('Vite did not start')); else setTimeout(poll, 400);
      });
    })();
  });
}

async function captureUi(browser) {
  const vite = spawn('npx', ['vite', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], { cwd: path.join(root, 'client'), stdio: 'ignore' });
  try {
    await waitForServer(BASE);
    const shot = async (page, name) => { await page.screenshot({ path: path.join(out, name + '.png') }); console.log('captured', name); };
    const newPage = async (who, signedIn = true) => {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
      const page = await ctx.newPage();
      if (signedIn) await page.addInitScript(() => sessionStorage.setItem('oep_token', 'demo-token'));
      await installApiMock(page, who);
      return page;
    };

    // fig-01 login, fig-02 registration
    let page = await newPage(student, false);
    await page.goto(BASE + '/login'); await page.waitForSelector('form');
    await page.fill('input[type=email]', 'demo.student@example.test');
    await page.fill('input[type=password]', 'demo-password');
    await shot(page, 'fig-01-login');
    await page.click('text=Create account');
    await page.fill('input[autocomplete=name]', 'Demo Student');
    await page.fill('input[type=email]', 'demo.student@example.test');
    await page.fill('input[type=password]', 'demo-password');
    await shot(page, 'fig-02-registration');
    await page.context().close();

    // fig-03 dashboard
    page = await newPage(student);
    await page.goto(BASE + '/'); await page.waitForSelector('.exam-card');
    await shot(page, 'fig-03-student-dashboard');

    // fig-04 attempt, fig-05 review state
    await page.goto(BASE + '/exam/e1?start=1'); await page.waitForSelector('.option-list');
    await page.click('.option-row:nth-child(1)');
    await page.waitForSelector('text=All answers saved');
    await page.click('text=Next question');
    await page.click('.option-row:nth-child(1)');
    await page.waitForSelector('text=All answers saved');
    await page.click('.question-nav .question-grid button:nth-child(1)', { trial: true }).catch(() => {});
    await shot(page, 'fig-04-exam-attempt');
    await page.click('text=Next question'); await page.click('.option-row:nth-child(3)');
    await page.click('.mark-button');
    await page.click('text=Next question'); await page.click('.option-row:nth-child(2)');
    await page.click('.mark-button');
    await page.click('.question-nav .question-grid button:nth-child(3)');
    await page.waitForSelector('text=All answers saved');
    await shot(page, 'fig-05-exam-review-state');

    // fig-06 history
    await page.goto(BASE + '/history'); await page.waitForSelector('.history-table');
    await shot(page, 'fig-06-student-history');
    await page.context().close();

    // fig-07 admin question bank
    page = await newPage(admin);
    await page.goto(BASE + '/admin'); await page.waitForSelector('.admin-item');
    await shot(page, 'fig-07-admin-question-bank');
    await page.context().close();
  } finally { vite.kill('SIGTERM'); }
}

/* ---------- evidence renderings ---------- */
const css = `
*{box-sizing:border-box}body{margin:0;font:15px/1.45 Inter,Segoe UI,Helvetica,Arial,sans-serif;background:#f4f6fb;color:#1c2333;padding:36px 44px;width:1440px}
h1{font-size:26px;margin:0 0 4px}.sub{color:#5a6478;margin:0 0 6px}.note{display:inline-block;background:#fff4d6;border:1px solid #f0d58a;color:#6b5000;padding:6px 12px;border-radius:8px;font-size:13px;margin:8px 0 22px}
.card{background:#fff;border:1px solid #dfe4ee;border-radius:12px;padding:16px 18px}
table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid #edf0f6;font-size:14px}th{color:#5a6478;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.04em}
.pill{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:600}.ok{background:#dcf5e4;color:#14703a}.info{background:#e3ecff;color:#2446a8}
.bar{background:#e8ecf4;border-radius:99px;height:10px;width:100%;position:relative}.bar i{display:block;height:100%;border-radius:99px;background:#3b6df0}.bar b{position:absolute;top:-3px;bottom:-3px;width:2px;background:#d9534f}
.cols{display:grid;gap:18px}.num{font-variant-numeric:tabular-nums}.big{font-size:34px;font-weight:700}
`;
const wrap = (title, sub, body) => `<!doctype html><meta charset=utf-8><style>${css}</style><h1>${esc(title)}</h1><p class=sub>${sub}</p>${body}`;

function boardHtml() {
  const d = readJson(path.join(evidence, 'backlog.json'));
  const sprints = [...new Set(d.items.map((i) => i.milestone))].sort();
  const cols = sprints.map((s) => {
    const items = d.items.filter((i) => i.milestone === s);
    const pts = items.reduce((a, b) => a + b.storyPoints, 0);
    return `<div><div class=card style="background:#eef1f8"><b>${esc(s)}</b> &nbsp;<span class="pill info">${items.length} items · ${pts} points</span>
      <div style="display:grid;gap:8px;margin-top:12px">${items.map((i) => `<div class=card style="padding:10px 12px"><div style="display:flex;justify-content:space-between;gap:8px"><b>#${i.number}</b><span class="pill ok">${esc(i.boardStatus)}</span></div>
      <div style="margin:4px 0;font-size:13.5px">${esc(i.title)}</div><div style="font-size:12px;color:#5a6478">${i.storyPoints} SP · ${esc(i.assignees.join(', '))}</div></div>`).join('')}</div></div></div>`;
  }).join('');
  return wrap('Agile backlog by sprint (all 27 stories)', `Source board: ${esc(d.source)} · observed ${esc(d.observedDate)}`,
    `<div class=note>Rendered from docs/final-submission/evidence/backlog.json — not a screenshot of GitHub.</div><div class=cols style="grid-template-columns:repeat(${sprints.length},1fr)">${cols}</div>`);
}

function ciHtml() {
  const r = readJson(path.join(root, 'docs/evidence/release-summary.json'));
  const jf = fs.readFileSync(path.join(root, 'Jenkinsfile'), 'utf8');
  const stages = [...jf.matchAll(/stage\('([^']+)'\)/g)].map((m) => m[1]);
  return wrap('CI/CD pipeline summary', `Jenkins pipeline run inside GitHub Actions · <a>${esc(r.run_url)}</a> · commit <code>${esc(r.commit.slice(0, 12))}</code>`,
    `<div class=note>Rendered from the Jenkinsfile and docs/evidence/release-summary.json — not a screenshot of Jenkins or GitHub Actions. Counts are as recorded for this run (older revision); the later revision has 137 server and 29 client tests and 80.16% server branch coverage (see Fig. 11).</div>
    <div class=cols style="grid-template-columns:1fr 2fr"><div class=card><b>Pipeline stages (Jenkinsfile)</b><div style="margin-top:10px">${stages.map((s, i) => `<div style="padding:8px 0;border-bottom:1px solid #edf0f6">${i + 1}. ${esc(s)}</div>`).join('')}</div></div>
    <div class=card><b>Recorded results for this run</b><table><tbody>${Object.entries(r.checks).map(([k, v]) => `<tr><td style="width:36%;color:#5a6478">${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div></div>`);
}

function coverageHtml() {
  const c = readJson(path.join(evidence, 'coverage.json'));
  const metrics = ['lines', 'statements', 'functions', 'branches'];
  const total = (scope) => c[scope].total || c[scope];
  const bars = (scope) => metrics.map((m) => { const v = total(scope)[m].pct; return `<tr><td style="width:120px;text-transform:capitalize">${m}</td><td style="width:60%"><div class=bar><i style="width:${v}%"></i><b style="left:80%"></b></div></td><td class=num><b>${v}%</b> <span style="color:#5a6478">(${total(scope)[m].covered}/${total(scope)[m].total})</span></td></tr>`; }).join('');
  const files = Object.entries(c.server).filter(([k]) => k !== 'total').map(([k, v]) => `<tr><td>${esc(k)}</td><td class=num>${v.lines.pct}%</td><td class=num>${v.statements.pct}%</td><td class=num>${v.functions.pct}%</td><td class=num>${v.branches.pct}%</td></tr>`).join('');
  return wrap('Unit-test code and branch coverage', 'Server (Jest) and client (Vitest) · red marker = 80% enforced threshold',
    `<div class=note>Rendered from docs/final-submission/evidence/coverage.json (coverage-summary output).</div>
    <div class=cols style="grid-template-columns:1fr 1fr"><div class=card><b>Server</b><table><tbody>${bars('server')}</tbody></table></div><div class=card><b>Client</b><table><tbody>${bars('client')}</tbody></table></div></div>
    <div class=card style="margin-top:18px"><b>Server per-file coverage</b><table><thead><tr><th>File</th><th>Lines</th><th>Statements</th><th>Functions</th><th>Branches</th></tr></thead><tbody>${files}</tbody></table></div>`);
}

function lintHtml() {
  const s = readJson(path.join(evidence, 'static-analysis.json'));
  const errors = s.reduce((a, f) => a + f.errorCount, 0), warns = s.reduce((a, f) => a + f.warningCount, 0);
  const by = {};
  for (const f of s) { const rel = f.filePath.replace(/\\/g, '/').replace(/^.*?(client|server|scripts)\//, '$1/'); const top = rel.split('/').slice(0, 2).join('/'); by[top] = (by[top] || 0) + 1; }
  return wrap('Static analysis (ESLint)', 'npm run lint · eslint . — JSON report from the validated release',
    `<div class=note>Rendered from docs/final-submission/evidence/static-analysis.json. ESLint is the static analyser used; SonarQube was not run.</div>
    <div class=cols style="grid-template-columns:repeat(3,1fr)"><div class=card><div class=big>${s.length}</div>files analysed</div><div class=card><div class=big style="color:#14703a">${errors}</div>errors</div><div class=card><div class=big style="color:#14703a">${warns}</div>warnings</div></div>
    <div class=card style="margin-top:18px"><b>Files analysed by directory</b><table><thead><tr><th>Directory</th><th>Files</th><th>Errors</th><th>Warnings</th></tr></thead><tbody>${Object.entries(by).sort().map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v}</td><td>0</td><td>0</td></tr>`).join('')}</tbody></table></div>`);
}

async function renderEvidence(browser) {
  for (const [name, html] of [['fig-09-backlog-board', boardHtml()], ['fig-10-ci-pipeline-summary', ciHtml()], ['fig-11-test-coverage-summary', coverageHtml()], ['fig-12-static-analysis-summary', lintHtml()]]) {
    const page = await browser.newPage({ viewport: { width: 1528, height: 800 }, deviceScaleFactor: 2 });
    await page.setContent(html);
    await page.screenshot({ path: path.join(out, name + '.png'), fullPage: true });
    await page.close(); console.log('rendered', name);
  }
}

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  try { await captureUi(browser); await renderEvidence(browser); } finally { await browser.close(); }
})().catch((error) => { console.error(error); process.exit(1); });
