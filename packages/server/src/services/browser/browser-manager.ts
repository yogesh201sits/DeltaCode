// src/services/browser/browser-manager.ts

import type{Browser,BrowserContext,Page} from "playwright";
import { chromium } from "playwright";

class BrowserManager {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;

  /**
   * Launch the browser if it isn't already running.
   */
  async launch() {
  console.log("launch() called");

  if (this.browser) {
    console.log("browser already exists");
    return;
  }

  console.log("Launching Chromium...");

  this.browser = await chromium.launch({
    headless: false,
  });

  console.log("Chromium launched");

  this.context = await this.browser.newContext();
  console.log("Context created");

  this.page = await this.context.newPage();
  console.log("Page created");
}
  /**
   * Returns the current page.
   * Automatically launches the browser if needed.
   */
  async getPage(): Promise<Page> {
    if (!this.browser || !this.context || !this.page) {
      await this.launch();
    }

    return this.page!;
  }

  /**
   * Opens a new tab and makes it the active page.
   */
  async newPage(): Promise<Page> {
    if (!this.browser || !this.context) {
      await this.launch();
    }

    this.page = await this.context!.newPage();

    return this.page;
  }

  /**
   * Returns true if the browser is running.
   */
  isRunning(): boolean {
    return this.browser !== null;
  }

  /**
   * Close everything and clean up.
   */
  async close() {
    if (this.page) {
      await this.page.close();
      this.page = null;
    }

    if (this.context) {
      await this.context.close();
      this.context = null;
    }

    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
}

export const browserManager = new BrowserManager();