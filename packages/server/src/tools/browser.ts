import { tool } from "ai";
import { z } from "zod";

import { browserExecutor } from "../services/browser/browser-executor";

export function createBrowserTool() {

    return tool({
        description:
            "Control a real browser using Playwright. Use this tool to navigate websites, click elements, fill forms, wait for page updates, extract information, and take screenshots.",

        inputSchema: z.object({
            actions: z.array(
                z.discriminatedUnion("type", [
                    z.object({
                        type: z.literal("goto"),
                        url: z.string().url(),
                    }),

                    z.object({
                        type: z.literal("click"),
                        selector: z.string(),
                    }),

                    z.object({
                        type: z.literal("type"),
                        selector: z.string(),
                        text: z.string(),
                    }),

                    z.object({
                        type: z.literal("press"),
                        key: z.string(),
                    }),

                    z.object({
                        type: z.literal("wait"),
                        ms: z.number(),
                    }),

                    z.object({
                        type: z.literal("extractText"),
                        selector: z.string(),
                    }),

                    z.object({
                        type: z.literal("hover"),
                        selector: z.string(),
                    }),

                    z.object({
                        type: z.literal("scroll"),
                        selector: z.string(),
                    }),

                    z.object({
                        type: z.literal("waitForSelector"),
                        selector: z.string(),
                        timeout: z.number().optional(),
                    }),

                    z.object({
                        type: z.literal("screenshot"),
                        fullPage: z.boolean().optional(),
                    }),
                ])
            ),
        }),

        execute: async ({ actions }) => {
            return browserExecutor.execute(actions);
        },
    });
}