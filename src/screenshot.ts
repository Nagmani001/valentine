import puppeteer from "puppeteer-extra";
import { Browser } from "puppeteer";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

puppeteer.use(StealthPlugin());
let count = 0;


const URL = "https://100x-valentine-party-2026.vercel.app";
const COUNT = 50;

async function runOne(browser: Browser, id: number) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();

  try {
    await page.setCacheEnabled(false);
    await page.setBypassServiceWorker(true);

    await page.setExtraHTTPHeaders({
      'Accept-Language': 'en-US,en;q=0.9',
      'Cache-Control': 'no-cache, no-store',
      'Pragma': 'no-cache',
    });

    const response = await page.goto(URL, { waitUntil: "networkidle0", timeout: 300000 });
    const status = response?.status() ?? 0;

    if (status === 200) {
      count++;
      console.log(`tab ${id}: ✅ ${status} | total: ${count}`);
    } else {
      console.log(`tab ${id}: ❌ ${status}`);
    }

  } catch (e) {
    console.log(e);
    console.log(`tab ${id} error`);
  }

  await page.close();
  await context.close();
}

(async () => {
  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    // @ts-ignore
    headless: "new",
    ...(process.env.PUPPETEER_EXECUTABLE_PATH && {
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
    }),
  });

  // Stagger requests to avoid rate limiting (429)
  while (true) {
    await Promise.all(
      Array.from({ length: COUNT }).map((_, i) =>
        new Promise(r => setTimeout(r, i * 500)).then(() => runOne(browser, i))
      )
    );
  }

  await browser.close();
  console.log("✅ all screenshots captured");
})();
