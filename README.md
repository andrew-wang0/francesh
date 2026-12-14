# Frances Hsueh

A simple portfolio built with Next.js App Router, TypeScript, and Tailwind CSS 4.

## Development

Use Node.js 26 LTS (`nvm use`), then run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` for a production build and `npm start` to serve it. Run `npm run typecheck` to check TypeScript.

## Content

Edit `src/data/portfolio.ts` for the name, introduction, LinkedIn URL, experience, and Random entries. The entries and introduction are example content. The LinkedIn button links to Frances's profile.

Each entry has a stable `id`. Entries with a `media` array open an internal gallery at `/experience/{id}` or `/random/{id}`; entries with an `href` open that external URL. The first entry in each section has an example gallery. Other entries link to `https://example.com`. Gallery photos use static imports for intrinsic dimensions and a responsive Tailwind columns layout. Add or remove items in an entry's `media` array to edit its gallery.

Images live in `public/images`. The header uses a single static image, with no rotation or switcher. Placeholder photographs are from Unsplash; see `public/images/credits.json` for source URLs.

The favicon is the Apple rocket emoji, stored in `src/app/icon.png` and registered automatically by Next.js. Source: [`emoji-datasource-apple` 16.0.0](https://cdn.jsdelivr.net/npm/emoji-datasource-apple@16.0.0/img/apple/64/1f680.png).

## Deployment

Import this GitHub repository into Vercel, select the Next.js preset, and use the repository root. `package.json` sets Node.js to `26.x`. No environment variables or custom Vercel configuration are required.

## Repository workflow

Commit and push changes directly to `main`. Do not create pull requests.

Design inspiration: [Andrew Wang's portfolio](https://github.com/andrew-wang0/portfolio).
