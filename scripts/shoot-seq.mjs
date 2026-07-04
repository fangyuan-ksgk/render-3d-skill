// shoot-seq.mjs <url> <outPrefix> [numFrames=6] [intervalMs=3000] [settleMs=2000]
// Temporal screenshot sequence of an animated page, using the installed Google Chrome.
// Requires playwright-core resolvable from the CWD you run this in:
//   cd <scratchpad> && npm install playwright-core   (no browser download needed — channel:'chrome')
import { createRequire } from 'module';
const require = createRequire(process.cwd() + '/');
const { chromium } = require('playwright-core');

const [url, outPrefix, numFrames = '6', intervalMs = '3000', settleMs = '2000'] = process.argv.slice(2);
if (!url || !outPrefix) { console.error('usage: node shoot-seq.mjs <url> <outPrefix> [n] [intervalMs] [settleMs]'); process.exit(1); }

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
await page.waitForTimeout(Number(settleMs));
for (let i = 0; i < Number(numFrames); i++) {
  await page.screenshot({ path: `${outPrefix}-f${i}.png` });
  if (i < Number(numFrames) - 1) await page.waitForTimeout(Number(intervalMs));
}
await browser.close();
if (errors.length) console.log('PAGE ERRORS:\n' + errors.slice(0, 10).join('\n'));
console.log(`captured ${numFrames} frames -> ${outPrefix}-f*.png`);
