# Whiskey Mess — website

The squeeze-funnel site for the Whiskey Mess newsletter. Next.js 15 (App
Router, TypeScript, Tailwind v4), deployed on Vercel. Full brief in
[docs/whiskey-mess-site-spec.md](docs/whiskey-mess-site-spec.md).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Without beehiiv keys, the signup form **mocks success in dev** so you can test
the /thanks flow. In production, missing keys fail loudly.

## Connect beehiiv

1. Copy `.env.example` to `.env.local`.
2. In beehiiv: Settings → Integrations → API → create a key. Fill in
   `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID` (starts with `pub_`).
3. On Vercel, add the same env vars in Project → Settings → Environment
   Variables.

The form posts to `/api/subscribe`, which calls the beehiiv v2 API with
`send_welcome_email: true` — **your beehiiv welcome email must contain the
link to `/issue-0`**. That's how the bribe is delivered. UTM parameters
(`utm_source`, `utm_medium`, `utm_campaign`) are captured on landing, survive
navigation, and are forwarded to beehiiv.

## Publishing content

- **New Messesment:** drop a `.mdx` file into `content/messesments/` (copy an
  existing one for the frontmatter shape). It appears in the grid, on the
  homepage, and in the sitemap automatically.
- **Archive an issue** (~1 week after sending): drop a `.mdx` file into
  `content/issues/` with `title`, `slug`, `date`, `description` frontmatter.
  The archive's empty state disappears on its own.
- **Issue #0** lives at `content/issue-0.mdx` — outside `content/issues/` on
  purpose, so it can never leak into the public archive. The page is
  `noindex` and blocked in robots.txt. Never link it from the site.
- Inside any MDX file you can use `<Stamp score={76} verdict="…" />`.

## Before launch (TODOs left in code)

- Real social handles in `lib/site.ts` (TikTok / Instagram / YouTube).
- Contact email in `lib/site.ts` if you'd rather not use the personal one.
- Swap proof-strip placeholder stickers in `app/page.tsx` for real video
  comments as they come in — never fake them.
- Real bottle photos in `public/img/bottles/` (referenced from each
  Messesment's `bottleImage` frontmatter).
- `NEXT_PUBLIC_SITE_URL` defaults to https://whiskey-mess.com — set it only to
  override (e.g. a preview deployment).
- Later, when ready: `NEXT_PUBLIC_GA_ID` (Google Analytics 4 measurement id;
  the form fires a `signup` event) and `NEXT_PUBLIC_SPARKLOOP_ID` (referral
  widget on /thanks and /issue-0). Both are off until set; the code needs no
  changes.
