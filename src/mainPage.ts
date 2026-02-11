import puppeteer from "puppeteer-extra";
import { Browser } from "puppeteer";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

puppeteer.use(StealthPlugin());

const URL = "https://100x-valentine-party-2026.vercel.app";
const COUNT = 1;

async function runOne(browser: Browser, id: number) {
  const page = await browser.newPage();
  await page.setCacheEnabled(false);
  await page.setBypassServiceWorker(true);

  try {
    const value = await page.goto(URL, { waitUntil: "load", timeout: 300000 });
    console.log(value?.status());
  } catch (e) {
    console.log(e);
    console.log(`tab ${id} error`);
  }

  await page.close();
}

(async () => {
  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    // @ts-ignore
    headless: "new",
  });

  await Promise.all(
    Array.from({ length: COUNT }).map((_, i) => runOne(browser, i))
  );
})();
