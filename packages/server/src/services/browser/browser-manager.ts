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
    if (this.browser) {
      return;
    }

    this.browser = await chromium.launch({
      headless: false, // Change to true in production
    });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();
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