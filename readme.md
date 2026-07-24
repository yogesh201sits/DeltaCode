<p align="center">
  <img width="900" height="400" alt="image" src="https://github.com/user-attachments/assets/ae486e0d-f5e9-4c28-87e4-3e7d151ac84b" />
</p>

<h1 align="center">DeltaCode</h1>

<p align="center">
  An open-source AI coding agent with a terminal user interface.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/runtime-Bun-black.svg" alt="Bun" />
  <img src="https://img.shields.io/badge/language-TypeScript-blue.svg" alt="TypeScript" />
  <img src="https://img.shields.io/badge/UI-OpenTUI-informational.svg" alt="OpenTUI" />
  <img src="https://img.shields.io/badge/backend-Hono-orange.svg" alt="Hono" />
  <img src="https://img.shields.io/badge/browser%20automation-Playwright-2EAD33.svg" alt="Playwright" />
  <img src="https://img.shields.io/badge/auth-Clerk-6C47FF.svg" alt="Clerk" />
  <img src="https://img.shields.io/badge/inference-Groq-F55036.svg" alt="Groq" />
  <img src="https://img.shields.io/badge/docs%20search-Firecrawl-D97706.svg" alt="Firecrawl" />
  <img src="https://img.shields.io/badge/scraping-Seltz-14B8A6.svg" alt="Seltz" />
  <img src="https://img.shields.io/badge/tools-Composio-4F46E5.svg" alt="Composio" />
  <img src="https://img.shields.io/badge/status-active%20development-yellow.svg" alt="Status" />
</p>

---

## Overview

DeltaCode is an open-source coding agent platform that operates directly within the terminal. It combines a modern text-based interface with a server-side orchestration layer, a structured tool system, browser automation, web search, and distinct planning and execution modes. Rather than moving code between an editor and a separate chat interface, DeltaCode reads, searches, edits, and executes commands within the context of a project, functioning as an integrated participant in the development workflow.

## Built On

DeltaCode is built on a modern, performance-oriented stack. Bun powers the runtime and workspace tooling, Hono handles backend orchestration, and OpenTUI drives the terminal interface. Authentication is managed through Clerk, model inference runs on Groq, and information retrieval is handled by Firecrawl for documentation search and Seltz for web scraping. Composio extends the agent's reach into external tools and services, while Playwright provides full browser automation. The entire codebase is written in TypeScript across a Bun-managed monorepo.

## Motivation

Conventional AI chat interfaces require developers to copy code and context back and forth between an editor and a browser window. DeltaCode is designed to remove that friction by operating with direct access to the project itself. It can inspect a repository, understand its structure, consult documentation, retrieve information from the web, modify files, and run terminal commands, all from within a single command-line session.

## Core Capabilities

**File System**
- Read file contents
- List directory structures
- Create new files
- Edit existing files

**Code Intelligence**
- Search source code with Grep
- Locate files with Glob pattern matching
- Explore and understand unfamiliar repositories

**Information Retrieval**
- General web search
- Documentation search
- Web scraping and content extraction

**Browser Automation**
- Navigate web pages
- Interact with page elements
- Extract page content
- Automate multi-step web workflows

**Execution**
- Run shell commands directly from the agent
- Install dependencies, run builds, and manage processes

**Session Persistence**
- Store and retrieve conversation history
- Maintain context across sessions

## Operating Modes

**Planning Mode**

A read-only mode in which the agent can inspect files, analyze code, search documentation, and produce implementation plans without modifying the project. This mode is intended for architecture review, debugging, and orientation within unfamiliar codebases.

**Action Mode**

A write-enabled mode in which the agent can create and edit files, execute commands, install dependencies, and carry out refactoring tasks.

## Tool Architecture

| Tool | Purpose |
|---|---|
| Read File | Read the contents of project files |
| List Directory | Explore folder structures |
| Grep | Search source code by pattern |
| Glob | Locate files by name pattern |
| Web Search | Query the web for general information |
| Documentation Search | Look up library and framework documentation |
| Web Scraper | Extract structured content from web pages |
| Browser | Automate browser-based interactions |
| Write File | Create new files |
| Edit File | Modify existing files |
| Bash | Execute shell commands |

## Project Architecture

```
deltacode/
├── packages/
│   ├── cli/          Terminal application and interface
│   ├── server/        Backend service and agent orchestration
│   ├── database/      Schema and persistence layer
│   └── shared/        Shared types and utilities
```

## Technology Stack

| Category | Technology |
|---|---|
| Runtime | Bun |
| Backend | Hono |
| Terminal Interface | OpenTUI |
| Browser Automation | Playwright |
| Authentication | Clerk |
| Language | TypeScript |
| Package Management | Bun Workspaces |

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/<org>/deltacode.git
cd deltacode
bun install
```

## Configuration

Create a `.env` file in the project root and provide the required credentials:

```env
API_URL=http://localhost:3000

DATABASE_URL=

GROQ_API_KEY=
SELTZ_API_KEY=

CLERK_OAUTH_CLIENT_SECRET=
CLERK_OAUTH_CLIENT_ID=
JWT_SECRET=
CLERK_FRONTEND_API=

CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

COMPOSIO_API_KEY=

FIRECRAWL_API_KEY=
```

## Usage

Start the development server:

```bash
bun dev
```

Launch the CLI:

```bash
bun cli
```

Once running, DeltaCode accepts natural-language instructions and translates them into a sequence of tool calls, such as reading relevant files, searching for existing implementations, editing code, and executing the resulting changes.

## Roadmap

Completed:

- Terminal interface
- File editing capability
- Shell command execution
- Browser automation
- Web search
- Documentation search
- Planning mode
- Conversation persistence

Planned:

- Repository-aware retrieval for long-term project memory
- Multi-agent workflows
- MCP protocol integration
- Native Git integration
- Session replay
- Plugin system

## Contributing

Contributions are welcome. To propose a change:

1. Fork the repository
2. Create a feature branch
3. Commit your changes with a clear message
4. Open a pull request describing the motivation and scope of the change
