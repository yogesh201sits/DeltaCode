import { browserManager } from "./browser-manager";

const page = await browserManager.getPage();

await page.goto("https://example.com");

console.log(await page.title());

await browserManager.close();