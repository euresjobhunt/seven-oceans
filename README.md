# seven oceans

Study-abroad consultancy website (marketing + lead capture + blog) — skeleton repository.

## What's included
- Next.js + Tailwind CSS app scaffold
- PWA basic config (`public/manifest.json`) and `next-pwa` integration
- Blog using Markdown files in `/content/posts`
- Simple local leads storage via `pages/api/leads` (stores to `data/leads.json`)
- Prisma schema (SQLite) + seed script template
- Sample pages: Home, Services, Contact, Blog
- Tests folder with a sample test (Jest) — run `npm test`

## Run locally (development)
1. Install dependencies:
```bash
npm install
```
2. Local development:
```bash
npm run dev
```
3. Visit http://localhost:3000

## Database (local)
This skeleton uses SQLite for local development. To use Prisma:
- Set `DATABASE_URL="file:./dev.db"` in your environment.
- Run migrations (if you add them): `npm run prisma:migrate`
- Seed sample data: `npm run prisma:seed`

## API
- `POST /api/leads` — create a new lead (JSON). Example curl:
```bash
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Jane Doe","email":"jane@example.com","phone":"+44...","country_of_interest":"UK","message":"Interested","source":"homepage"}'
```

## PWA
`next-pwa` is configured in `next.config.js`. Add icons in `public/icons/` to activate installability.

## Tests
This repo includes test tooling. Run:
```bash
npm test
```

## Replit & automation notes
This skeleton references the user's Replit guidance file available on the environment at:
`/mnt/data/replit-instructions.md`
You can use that file as a reference for `.replit` and `replit.nix` configuration.

## Next steps & TODOs
- Replace placeholder copy (files under `content/posts`) with final copy.
- Add real email integration (SMTP / SendGrid) for contact form.
- Replace JSON-file lead storage with Prisma DB calls (see `prisma/schema.prisma` and `prisma/seed.js`).
- Add authentication for staff/admin pages (optional).
- Add production-ready caching and security headers before deploy.

