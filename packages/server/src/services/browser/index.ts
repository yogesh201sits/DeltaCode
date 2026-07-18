import { chromium } from "playwright";

async function main() {
  console.log("Before launch");

  const browser = await chromium.launch({
    headless: false,
  });

  console.log("After launch");

  const page = await browser.newPage();

  await page.goto("https://google.com");

  console.log(await page.title());

  await browser.close();
}

main().catch(console.error);