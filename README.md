# next-blog-spa

Tiny Next.js (App Router) blog. Phase 2 fixture for the
[Deviax](https://github.com/deviax-ai/aura_deploy) e2e matrix —
exercises the Next.js path: standalone-output build, no DB, server
components fetching from a (vibe-hardcoded) upstream URL.

## Run locally

```sh
npm install
npm run dev   # http://localhost:3000
```

## Routes

- `/` → server-rendered post list
- `/api/health` → 200 ok
- `/api/posts` → JSON list of baked-in posts

## Seeded vibe-problems

| File | Line | What's wrong |
|---|---|---|
| `app/page.tsx` | 5 | Server-component `fetch` URL hardcoded to `http://localhost:4000/api/posts` |
| `app/api/posts/route.ts` | 3 | Hardcoded `SESSION_SECRET` |
| no `Dockerfile` / no `output: 'standalone'` in next.config.js | — | Deviax should generate both (multi-stage `node:20 → next standalone runner`) |

## License

MIT.
