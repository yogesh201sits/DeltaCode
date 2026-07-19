import type { Mode } from "@deltacode/database/enums";
import { createReadFileTool } from "./read-file";
import { createListDirectoryTool } from "./list-directory";
import { createWriteFileTool } from "./write-file";
import { createEditFileTool } from "./edit-file";
import { createGrepTool } from "./grep";
import { createGlobTool } from "./glob";
import { createBashTool } from "./bash";
import { createWebSearchTool } from "./web-search";
import { createWebScrapeTool } from "./crawl";
import { createFirecrawlSearchTool } from "./crawl";
import { createBrowserTool } from "./browser";

export function createTools(cwd: string, mode: Mode) {
  const readOnlyTools = {
    readFile: createReadFileTool(cwd),
    listDirectory: createListDirectoryTool(cwd),
    grep: createGrepTool(cwd),
    glob: createGlobTool(cwd),
    webSearch:createWebSearchTool(),
    docsUrlSearch:createFirecrawlSearchTool(),
    webSrcap:createWebScrapeTool(),
    browser: createBrowserTool()
  };

  if (mode === "PLAN") {
    return readOnlyTools;
  }

  return {
    ...readOnlyTools,
    writeFile: createWriteFileTool(cwd),
    editFile: createEditFileTool(cwd),
    bash: createBashTool(cwd),
  };
};