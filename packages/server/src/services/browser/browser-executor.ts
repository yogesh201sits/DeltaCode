// src/services/browser/browser-executor.ts

import { browserManager } from "./browser-manager";
import type {
    BrowserAction,
    BrowserActionResult,
} from "./types";

export class BrowserExecutor {
    async execute(
        actions: BrowserAction[]
    ): Promise<BrowserActionResult[]> {
        const page = await browserManager.getPage();

        const results: BrowserActionResult[] = [];

        for (const action of actions) {
            try {
                switch (action.type) {
                    case "goto": {
                        await page.goto(action.url, {
                            waitUntil: "networkidle",
                        });

                        results.push({
                            action: action.type,
                            success: true,
                            data: {
                                url: page.url(),
                                title: await page.title(),
                            },
                        });

                        break;
                    }

                    case "click": {
                        await page.click(action.selector);

                        results.push({
                            action: action.type,
                            success: true,
                        });

                        break;
                    }

                    case "type": {
                        await page.fill(action.selector, action.text);

                        results.push({
                            action: action.type,
                            success: true,
                        });

                        break;
                    }

                    case "press": {
                        await page.keyboard.press(action.key);

                        results.push({
                            action: action.type,
                            success: true,
                        });

                        break;
                    }

                    case "wait": {
                        await page.waitForTimeout(action.ms);

                        results.push({
                            action: action.type,
                            success: true,
                        });

                        break;
                    }

                    case "hover": {
                        await page.locator(action.selector).hover();

                        results.push({
                            action: action.type,
                            success: true,
                        });

                        break;
                    }

                    case "scroll": {
                        await page.locator(action.selector).scrollIntoViewIfNeeded();

                        results.push({
                            action: action.type,
                            success: true,
                        });

                        break;
                    }

                    case "waitForSelector": {
                        await page.waitForSelector(action.selector, {
                            timeout: action.timeout ?? 5000,
                        });

                        results.push({
                            action: action.type,
                            success: true,
                        });

                        break;
                    }

                    case "screenshot": {
                        const screenshot = await page.screenshot({
                            fullPage: action.fullPage ?? true,
                            type: "png",
                        });

                        results.push({
                            action: action.type,
                            success: true,
                            data: {
                                image: screenshot.toString("base64"),
                            },
                        });

                        break;
                    }

                    case "evaluate": {
                        const result = await page.evaluate(action.expression);

                        results.push({
                            action: action.type,
                            success: true,
                            data: result,
                        });

                        break;
                    }

                    case "extractText": {
                        const text = await page.textContent(action.selector);

                        results.push({
                            action: action.type,
                            success: true,
                            data: {
                                text,
                            },
                        });

                        break;
                    }

                    default: {
                        const unknownAction = action as never;

                        results.push({
                            action: (unknownAction as BrowserAction).type,
                            success: false,
                            error: "Unknown action",
                        });
                    }
                }
            } catch (error) {
                results.push({
                    action: action.type,
                    success: false,
                    error:
                        error instanceof Error
                            ? error.message
                            : "Unknown error",
                });
            }
        }

        return results;
    }
}

export const browserExecutor = new BrowserExecutor();