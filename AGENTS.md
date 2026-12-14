# Repository instructions

- After every user request that changes this repository, automatically commit and push the completed changes directly to `main` without asking for confirmation. Do not create pull requests. If there are no changes, confirm the working tree is clean and `main` is synced; do not create an empty commit.
- Use standard Next.js App Router, TypeScript, and Tailwind CSS 4.
- Keep the implementation simple and maintainable. Store portfolio content in `src/data/portfolio.ts`.
- Preserve the reference portfolio's spacing, typography, responsive layout, and colors. Simplify class implementation only when it preserves the styling. Placeholder entry links use `https://example.com`.
- Keep the header image static, with no image switcher. Navigation includes Experience and Random only; LinkedIn is the only header social link.
- Use Node.js 26 LTS for compatibility with Vercel.
- Prioritize implementation and quick turnaround. Skip long commands for routine changes; use short targeted checks, and run a production build only when necessary or when there is a concrete build concern.
- Define section paths, labels, and entries in `src/data/portfolio.ts`. The shared catch-all route renders configured lists and galleries; do not add per-entry route files.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
