'use strict';
// Captures public GitHub pages as evidence: a screenshot plus the page text (the text stays useful when styles cannot load). Needs Playwright + Chromium and network access to github.com.
// Usage: node scripts/capture-github-evidence.cjs [outputDir]
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');
const out = path.resolve(process.argv[2] || path.join(__dirname, '../docs/screenshots/github'));
fs.mkdirSync(out, { recursive: true });
const R = 'https://github.com/Team-OnlineExamPortal/OnlineExamPortal';
const targets = [
  ['board', 'https://github.com/orgs/Team-OnlineExamPortal/projects/1', false],
  ['repo-home', R, false],
  ['pull-requests-all', R + '/pulls?q=is%3Apr', false],
  ['pr-57-review', R + '/pull/57', true],
  ['pr-76-merged', R + '/pull/76', true],
  ['commits-main', R + '/commits/main', false],
  ['contributors', R + '/graphs/contributors', false],
  ['issues-all', R + '/issues?q=is%3Aissue', false],
  ['milestones', R + '/milestones?state=closed', false],
  ['branches', R + '/branches', false],
  ['actions-runs', R + '/actions', false],
  ['actions-run-44678707349', R + '/actions/runs/44678707349', true],
];
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1.5 });
  const page = await ctx.newPage();
  const log = [];
  for (const [name, url, full] of targets) {
    try {
      const r = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(2500);
      await page.screenshot({ path: path.join(out, name + '.png'), fullPage: full });
      fs.writeFileSync(path.join(out, name + '.txt'), await page.evaluate(() => (document.querySelector('main') || document.body).innerText));
      log.push({ name, url, status: r && r.status(), title: await page.title(), capturedAt: new Date().toISOString() });
    } catch (e) { log.push({ name, url, error: e.message.slice(0, 160) }); }
  }
  fs.writeFileSync(path.join(out, 'capture-log.json'), JSON.stringify(log, null, 2));
  console.log(log.map((l) => `${l.name}: ${l.status || l.error} ${l.title || ''}`).join('\n'));
  await browser.close();
})();
