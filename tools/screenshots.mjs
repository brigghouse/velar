// Genera las capturas de 1280 x 800 para las tiendas en docs/capturas.
//   node tools/build.mjs && node tools/screenshots.mjs
// Usa un Chromium real con la extensión cargada (requiere Playwright).
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist', 'chromium');
const out = join(root, 'docs', 'capturas');
const profile = mkdtempSync(join(tmpdir(), 'velar-capturas-'));
mkdirSync(out, { recursive: true });

const context = await chromium.launchPersistentContext(profile, {
  channel: 'chromium',
  headless: true,
  locale: 'es-ES',
  viewport: { width: 1280, height: 800 },
  args: [`--disable-extensions-except=${dist}`, `--load-extension=${dist}`, '--lang=es-ES'],
});
try {
  const worker = context.serviceWorkers()[0] ?? await context.waitForEvent('serviceworker');
  const id = new URL(worker.url()).host;
  const page = await context.newPage();
  const open = async () => {
    await page.goto(`chrome-extension://${id}/ui/options.html`);
    await page.waitForSelector('#app[data-ready="true"]');
  };
  const idle = () => page.waitForFunction(() => !document.querySelector('button.btn:disabled'));
  const shot = (name) => page.screenshot({ path: join(out, name) });

  await open();
  if ((await page.evaluate(() => document.documentElement.lang)) !== 'es') {
    await page.click('.lang button:nth-child(1)');
    await page.waitForFunction(() => document.documentElement.lang === 'es');
  }
  await shot('1-revision.png');

  await page.click('article[data-id="thirdPartyCookies"] details.more > summary');
  await page.locator('article[data-id="thirdPartyCookies"]').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -140));
  await shot('2-explicacion.png');

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.click('[data-action="fix-all"]');
  await page.waitForSelector('[data-action="fix-all"]', { state: 'detached' });
  await idle();
  await shot('3-protegido.png');

  await page.emulateMedia({ colorScheme: 'dark' });
  await shot('4-oscuro.png');
  console.log(`Capturas guardadas en ${out}`);
} finally {
  await context.close();
  rmSync(profile, { recursive: true, force: true });
}
