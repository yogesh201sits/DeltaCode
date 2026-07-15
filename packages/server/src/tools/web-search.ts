import { tool } from "ai";
import { z } from "zod";
import { Seltz } from "seltz";

const client = new Seltz();

export function createWebSearchTool() {
  return tool({
    description:
      "Search the live web for recent information. Use this whenever information may be outdated or unavailable in the local repository.",

    inputSchema: z.object({
      query: z.string().describe("Search query"),
      maxResults: z.number().min(1).max(10).default(5),
    }),

    execute: async ({ query, maxResults }) => {
      try {
        const response = await client.search({
          query,
          maxResults,
        });

        return {
          results: response.documents.map((doc) => ({
            url: doc.url,
            content: doc.content,
            publishedDate: doc.publishedDate ?? null,
          })),
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);

        return {
          error: `Web search failed: ${message}`,
        };
      }
    },
  });
}