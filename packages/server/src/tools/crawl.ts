import { tool } from "ai";
import { z } from "zod";
import { Firecrawl } from "firecrawl";

const firecrawl = new Firecrawl({
    apiKey: process.env.FIRECRAWL_API_KEY!,
});

export function createWebScrapeTool() {
    return tool({
        description:
            "Scrape a webpage and return clean Markdown content.",

        inputSchema: z.object({
            url: z.url(),
        }),

        execute: async ({ url }) => {
            try {
                const response = await firecrawl.scrape(url, {
                    formats: ["markdown"],
                });

                return {
                    url,
                    title: response.metadata?.title,
                    markdown: response.markdown,
                };
            } catch (err) {
                return {
                    error: err instanceof Error ? err.message : String(err),
                };
            }
        },
    });
}

export function createFirecrawlSearchTool() {
    return tool({
        description: `
            Search the web for technical documentation and programming resources.

            Use this tool when:
            - You need the latest programming or technical information.
            - You need official documentation for a library, framework, SDK, or API.
            - You need migration guides, release notes, or setup instructions.
            - You need examples from official documentation.
            - You need to discover relevant documentation before scraping a page.

            Do NOT use this tool when:
            - The information already exists in the repository.
            - You already know the exact URL (use web_scrape instead).
            - You only need to read the contents of a specific webpage (use web_scrape instead).
            `,

        inputSchema: z.object({
            query: z.string().describe("The search query"),
            limit: z
                .number()
                .min(1)
                .max(10)
                .default(5)
                .describe("Maximum number of search results"),
        }),

        execute: async ({ query, limit }) => {
            try {
                const response = await firecrawl.search(query, {
                    limit,
                });

                return {
                    web: response.web ?? [],
                    news: response.news ?? [],
                    images: response.images ?? [],
                };
            } catch (err) {
                return {
                    error: err instanceof Error ? err.message : String(err),
                };
            }
        },
    });
}