# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

UIGen is an AI-powered React component generator with live preview. Users describe components in a chat interface, and Claude generates React code that renders in a live preview panel. It supports both authenticated users (with project persistence) and anonymous users.

## Commands

- **Setup**: `npm run setup` (installs deps, generates Prisma client, runs migrations)
- **Dev server**: `npm run dev` (uses Turbopack, runs on localhost:3000)
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Tests**: `npm run test` (vitest, runs all tests)
- **Single test**: `npx vitest run src/path/to/test.test.ts`
- **DB reset**: `npm run db:reset`

Note: The `dev` script uses `set NODE_OPTIONS=...` (Windows-style). The `build`/`start`/`dev:daemon` scripts use Unix-style `NODE_OPTIONS=...`.

## Architecture

### Core Flow

1. User sends a message via the chat interface
2. `ChatProvider` (`src/lib/contexts/chat-context.tsx`) sends it to `/api/chat` via Vercel AI SDK's `useChat`
3. The API route (`src/app/api/chat/route.ts`) streams responses using `streamText` with two tools: `str_replace_editor` and `file_manager`
4. Tool calls modify a `VirtualFileSystem` instance on the server; the client-side `FileSystemProvider` mirrors those changes via `onToolCall`
5. `PreviewFrame` transforms virtual files into an import map with blob URLs (`src/lib/transform/jsx-transformer.ts`) and renders them in an iframe

### Virtual File System

`VirtualFileSystem` (`src/lib/file-system.ts`) is the central abstraction. It's an in-memory tree of `FileNode` objects (files and directories). It exists both server-side (in the API route) and client-side (in React context). Files are never written to disk. The VFS serializes to/from JSON for persistence in the database and for sending to the API.

### AI Provider

`src/lib/provider.ts` — If `ANTHROPIC_API_KEY` is set, uses Claude (claude-haiku-4-5). Otherwise, falls back to a `MockLanguageModel` that returns static responses for demo purposes. The mock model simulates multi-step tool calling (creates App.jsx, then a component file, then enhances it).

### Preview System

`src/lib/transform/jsx-transformer.ts` handles:
- Babel transpilation of JSX/TSX to JS
- Import map generation (local files as blob URLs, third-party packages via esm.sh)
- CSS extraction and injection
- `@/` path alias resolution (maps to virtual FS root)
- Placeholder modules for missing imports

### Auth & Data

- JWT-based auth using `jose` (`src/lib/auth.ts`), stored in httpOnly cookies
- Prisma with SQLite (`prisma/schema.prisma`) — two models: `User` and `Project`
- Projects store messages and file system data as JSON strings
- Anonymous users can use the app but data isn't persisted to DB

### Routing

- `/` — Anonymous users see `MainContent` directly; authenticated users redirect to their most recent project
- `/[projectId]` — Authenticated project page, loads saved messages and file data

### Key Contexts

- `FileSystemProvider` — Manages VFS state, handles tool call side-effects, tracks selected file
- `ChatProvider` — Wraps Vercel AI SDK's `useChat`, wires tool calls to file system context

## Testing

Tests use Vitest + jsdom + React Testing Library. Test files live alongside source code in `__tests__/` directories. The vitest config uses `vite-tsconfig-paths` for path alias resolution.
