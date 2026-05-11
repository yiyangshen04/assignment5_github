const fs = require('fs');
const path = require('path');

const tests = [
  ['Mobile', 'reports/quickpizza-mobile.report.json'],
  ['Desktop', 'reports/quickpizza-desktop.report.json'],
];

const audits = [
  ['FCP', 'first-contentful-paint'],
  ['LCP', 'largest-contentful-paint'],
  ['CLS', 'cumulative-layout-shift'],
  ['TBT', 'total-blocking-time'],
];

function readReport(reportPath) {
  return JSON.parse(fs.readFileSync(path.resolve(reportPath), 'utf8'));
}

function formatScore(score) {
  return score === null || score === undefined ? 'N/A' : `${Math.round(score * 100)}`;
}

for (const [label, reportPath] of tests) {
  const report = readReport(reportPath);
  console.log(`\n${label}`);
  console.log(`Performance score: ${formatScore(report.categories.performance.score)}`);
  console.log('| Metric | Value | Score |');
  console.log('|---|---:|---:|');
  for (const [metric, id] of audits) {
    const audit = report.audits[id];
    console.log(`| ${metric} | ${audit.displayValue} | ${formatScore(audit.score)} |`);
  }
}
