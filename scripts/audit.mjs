import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'fs';

async function runAudit() {
  const url = process.argv[2] || 'http://127.0.0.1:3000/';
  const formFactor = process.argv[3] || 'mobile'; // 'mobile' or 'desktop'

  console.log(`Launching Chrome for Lighthouse audit (${formFactor}) on ${url}...`);

  const chrome = await chromeLauncher.launch({
    chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'],
  });

  const options = {
    logLevel: 'error',
    output: 'json',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    port: chrome.port,
    formFactor: formFactor,
    screenEmulation: formFactor === 'desktop' ? {
      mobile: false,
      width: 1350,
      height: 940,
      deviceScaleFactor: 1,
      disabled: false,
    } : {
      mobile: true,
      width: 412,
      height: 823,
      deviceScaleFactor: 1.75,
      disabled: false,
    },
    throttling: formFactor === 'desktop' ? {
      rttMs: 40,
      throughputKbps: 10 * 1024,
      cpuSlowdownMultiplier: 1,
      requestLatencyMs: 0,
      downloadThroughputKbps: 0,
      uploadThroughputKbps: 0,
    } : {
      rttMs: 150,
      throughputKbps: 1.6 * 1024,
      cpuSlowdownMultiplier: 4,
      requestLatencyMs: 0,
      downloadThroughputKbps: 0,
      uploadThroughputKbps: 0,
    },
  };

  const runnerResult = await lighthouse(url, options);
  const reportJson = JSON.parse(runnerResult.report);

  await chrome.kill();

  console.log('\n================ LIGHTHOUSE SCORES ================');
  for (const [key, category] of Object.entries(reportJson.categories)) {
    const score = Math.round(category.score * 100);
    console.log(`${category.title.padEnd(20)}: ${score}/100`);
  }
  console.log('===================================================\n');

  console.log('Failing or Warning Audits:');
  for (const [id, audit] of Object.entries(reportJson.audits)) {
    if (audit.score !== null && audit.score < 1 && audit.scoreDisplayMode !== 'notApplicable' && audit.scoreDisplayMode !== 'informative') {
      console.log(`- [${Math.round(audit.score * 100)}] ${audit.title} (${id}): ${audit.displayValue || audit.explanation || ''}`);
      if (audit.details?.items?.length) {
        console.log(`  Items:`, JSON.stringify(audit.details.items.slice(0, 3), null, 2));
      }
    }
  }

  // Save report
  fs.writeFileSync(`lighthouse-report-${formFactor}.json`, runnerResult.report);
  console.log(`Saved report to lighthouse-report-${formFactor}.json`);
}

runAudit().catch((err) => {
  console.error('Audit failed:', err);
  process.exit(1);
});
