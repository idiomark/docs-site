# Idiomark Documentation

The official documentation site for [Idiomark](https://idiomark.org) — built with [Docusaurus](https://docusaurus.io) and published at **https://docs.idiomark.org**.

## Development

```bash
pnpm install
pnpm start        # dev server with hot reload
pnpm build        # production build to ./build
pnpm serve        # serve the production build locally
```

Requires Node.js >= 20.

## Structure

- `docs/` — documentation content (MDX)
- `blog/` — release notes and announcements
- `src/` — custom pages, components, and styles
- `static/` — images, favicons, and other static assets
- `sidebars.js` — navigation structure
- `i18n/` — preserved translation workspace (disabled in config until content stabilizes)

## Deployment

Cloudflare Pages builds from `main`:

- Build command: `pnpm build`
- Output directory: `build`
- Node version: 20

## Engine

The Idiomark engine, SDK, and CLI live in [idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine).
