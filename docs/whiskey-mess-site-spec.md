# WHISKEY MESS — Website Spec

Project brief for Claude Code. Read fully before writing any code. When in doubt, re-read "Non-negotiables."

---

## 1. What this is

Whiskey Mess is a free weekly whiskey newsletter for curious beginners. Positioning: **anti-snob**. We explain whiskey without the tweed, the gatekeeping, or the "notes of forgotten library" nonsense. The brand is allowed to be funny, self-deprecating, and messy — it is literally called Whiskey Mess.

**The funnel:** short-form video (TikTok / Reels / Shorts) → this website → newsletter signup (beehiiv).

**The one metric that matters:** email signups. Every page exists to move a visitor toward the signup form. If a design or copy decision doesn't serve that, cut it.

**Newsletter structure (referenced across the site — English section names):**
1. **First Pour** — a short human foreword
2. **Top Shelf** — beginner-useful whiskey news
3. **Behind the Still** — the distillery review
4. **Messesment** — the branded bottle review (our coined pun; treat it as the crown-jewel brand asset)

---

## 2. Funnel logic (Brunson principles, applied)

This is a squeeze funnel wearing a full-site costume. The rules:

- **Homepage = squeeze page.** One goal, one primary CTA: the email form. It is not a "welcome to our website" page.
- **Hook → Story → Offer** on every conversion surface. Hook = curiosity headline. Story = why this exists / who's behind it. Offer = the newsletter, stacked (see §6).
- **The bribe is Issue #0 — gated, instant, evergreen.** Subscribing gets you "Issue #0: The Whiskey Starter Kit" in your inbox within a minute. It's a special evergreen issue that never appears on the site — subscriber-only, forever. The bribe pays NOW, not next Thursday (instant gratification is what makes a squeeze page squeeze).
- **Risk reversal comes from the public archive.** Regular issues get published on-site ~1 week after they're sent. Skeptics verify quality without an email; subscribers get everything first plus the exclusive Issue #0. Proof stays free, the reward stays gated.
- **One CTA per page.** Secondary links ("read the sample") are allowed only when they lead deeper into the funnel. No dead ends: every page bottoms out in an email form.
- **Thank-you page is the second conversion.** SparkLoop referral widget + social follows live there. Don't waste it on "Thanks!".
- **Tag all traffic.** Every video link carries `?utm_source=tiktok&utm_campaign=ep08` etc. The signup form must capture and forward UTM params to beehiiv so we know which episodes convert (Traffic Secrets 101).
- **Social proof rule:** never fake it. Early phase = borrow proof from video comments and view counts. Add subscriber counts only when the number is impressive.

**Benchmark:** warm video traffic to a squeeze page should convert 15%+ of unique visitors. Below 10%, the hook is wrong — fix copy before touching design.

---

## 3. Site architecture

```
/                → Squeeze page (home)
/issue-0         → Issue #0 (noindex, linked only from the welcome email)
/messesments     → Bottle review archive (Messesment cards)
/messesments/[slug] → Single review
/archive         → Past issues (MDX on-domain, published ~1 week after send)
/archive/[slug]  → Single issue
/about           → The story / attractive-character page
/thanks          → Post-signup: confirm-email instruction + SparkLoop + socials
/privacy         → Privacy policy (GDPR — we collect emails in the EU)
```

**Nav (max):** Logo · Messesments · Archive · About · [Get Issue #0 →] button. Nothing else. Every nav item removed is a conversion point gained.

**Archive decision:** publish issues as MDX on this domain (copy-paste from beehiiv per issue). beehiiv is the *send* mechanism; the website owns the content and the SEO. beehiiv's hosted archive sits on their subdomain and builds their asset, not ours. Publish each issue ~1 week after send: subscribers stay first-class, the archive stays honest proof, and "get it Thursday instead of next week" becomes part of the offer.

**Age gate:** NO modal age gate — it would execute the TikTok traffic on arrival. Instead: "18+ / drink responsibly" microcopy under the signup form + a responsible-drinking line in the footer. (Editorial newsletter, not alcohol sales. Sandro's final legal call.)

---

## 4. Design system

### 4.1 Direction

Cartoonish, hand-drawn, ink-and-splash — the logo's world extended into a website. Think comic sticker sheet meets vintage bottle label, NOT elegant cream editorial. **The failure mode to avoid:** cream background + serif + terracotta accent drifting into the tasteful, minimal, "premium newsletter" template. That look is everywhere and it's the opposite of Mess. When a section starts feeling refined, add ink, rotation, or a splash.

Spend the boldness on the cartoon treatment; keep body text and forms disciplined and readable. Wobbly frame, clean content.

### 4.2 Tokens

```css
:root {
  --cream:      #FAF4E8;  /* page background (from logo) */
  --ink:        #1C1917;  /* text, borders, outlines */
  --mess:       #C2470F;  /* burnt orange — primary CTA, "MESS" energy */
  --amber:      #E8940C;  /* whiskey gold — highlights, splashes */
  --amber-deep: #A85E00;  /* hover/pressed states, splash shading */
  --paper:      #FFFDF7;  /* card surfaces, slightly lighter than bg */
}
```

Contrast rules: body text is always `--ink` on `--cream`/`--paper`. `--amber` never carries text. White text on `--mess` is allowed for buttons only.

### 4.3 Typography

- **Headlines (H1/H2):** `Alfa Slab One` — chunky, friendly, close cousin to the logo lettering. Tight leading, generous size.
- **Accents/annotations/stickers:** `Permanent Marker` — hand-scrawled labels, arrows, stamp text, "totally not sponsored" asides. NEVER body text, never more than a phrase at a time.
- **Body/UI:** `Nunito Sans` — warm, round, readable. 17–18px base, 1.6 line height.

Load via `next/font` (self-hosted, no layout shift). If a face fights the logo when seen side by side, swap it — the logo wins.

### 4.4 Cartoon component language

- **Ink borders:** 3px solid `--ink` on cards, buttons, inputs.
- **Hard offset shadows:** `box-shadow: 5px 5px 0 var(--ink)` — comic sticker depth, no blur ever.
- **Slight rotation:** cards and stickers get `rotate(-2deg to 2deg)`, alternating. Subtle. Content inside stays level.
- **Splash SVGs:** hand-drawn whiskey splashes/drips as section dividers and decoration (2–3 reusable inline SVGs in `--amber`/`--mess`). This is the signature texture of the site.
- **Squiggle underlines:** hand-drawn SVG underline under key headline words.
- **The Messesment Stamp:** THE signature element. A rotated rubber-stamp badge on every review: score + a one-line verdict ("MESSESMENT: 8.4 — DANGEROUSLY SIPPABLE"). Ink border, marker font, slight grunge. Make it screenshot-worthy; it's the shareable unit of the brand.
- **Buttons:** `--mess` fill, white text, ink border, offset shadow; on hover, shadow shrinks and button translates 2px toward it (press-down feel). 1° wiggle on hover is allowed.

### 4.5 Don'ts

No gradients, no glassmorphism, no thin gray hairlines, no stock photography, no generic SaaS spacing, no emoji as design elements, no blur shadows. Photos of actual bottles are fine inside Messesment cards; everything else is drawn.

### 4.6 Motion & floor

Minimal motion: button press-down, a splash animation on successful signup, optional scroll-reveal on home sections. Respect `prefers-reduced-motion`. Quality floor without announcing it: fully responsive, visible keyboard focus (ink outline, offset), semantic HTML, alt text.

---

## 5. Page specs

### 5.1 Home (squeeze page) — section order

1. **Hero.** Logo mark, H1 hook, subhead that names the bribe ("Subscribe and get Issue #0 — the Whiskey Starter Kit — in your inbox in 60 seconds"), email form (single field + button), microcopy under it: "Free. Weekly. Unsubscribe whenever. 18+." Secondary text link: "Suspicious? Read past issues first →" (/archive). No image competing with the headline — the headline is the LCP.
2. **Proof strip.** Rotated sticker-quotes pulled from real video comments + "as seen on TikTok/Shorts". (Placeholder-ready; swap in real quotes.)
3. **What's inside.** The four newsletter sections as four cartoon panels (First Pour / Top Shelf / Behind the Still / Messesment), one line each, drawn icons.
4. **Issue #0 showcase.** A cartoon "contents card" of what's inside Issue #0 (see §5.3) + a form repeat. Sell the bribe, don't just mention it.
5. **Latest Messesments.** Three review cards with stamps → /messesments.
6. **Story snippet.** 3–4 sentences of the attractive-character story + link to /about.
7. **FAQ.** Exactly the objections: "I know nothing about whiskey" (perfect, that's who this is for) / "Is this sponsored?" (no — reviews are ours) / "What does it cost?" (nothing) / "How long is an issue?" (~5 minutes).
8. **Final CTA block.** Big splash background, repeat the form.
9. **Footer:** Archive, Privacy, responsible-drinking line, socials.

**Mobile:** sticky bottom CTA bar (appears after scrolling past hero) → scrolls to form.

### 5.2 Headline direction (H1 candidates — pick/test, don't average them)

- "Learn whiskey. Skip the snobbery."
- "Whiskey, explained by someone who isn't pretentious about it."
- "The whiskey newsletter for people who nod along at tastings."
- "Get into whiskey without pretending you taste 'forgotten library.'"

Subhead pattern: what it is + time cost + for whom. E.g., "One free 5-minute email a week: what to buy, what to skip, and what all the words on the label actually mean."

**Voice rules (all copy, all pages):** every technical term gets a plain-English gloss in the same sentence. Short sentences. Self-deprecating beats authoritative. Punch up at snobs, never down at beginners. Sound like a friend who's two bottles ahead of you, not a sommelier.

### 5.3 Issue #0 — the bribe (`/issue-0`)

**Content (evergreen; follows the exact four-section format so it trains readers on the franchise):**
1. **First Pour** — why Whiskey Mess exists, in Sandro's voice
2. **Top Shelf** — "The only 10 whiskey words you actually need" (label decoder)
3. **Behind the Still** — 2-minute primer: how whiskey is actually made
4. **Messesment** — "3 starter bottles under €40," fully stamped and scored

**Delivery: link, not PDF.** The traffic is mobile TikTok viewers — PDFs download badly, render worse, and can't carry CTAs or referral links. Issue #0 lives at `/issue-0` on-domain: full site design, `noindex`, linked only from the beehiiv welcome email. A page stays updatable (swap a bottle when prices change) and measurable; a PDF is frozen the day it's exported.

The page ends with the SparkLoop referral ask — the reader's highest-excitement moment is right after consuming the bribe.

### 5.4 /messesments + detail

Archive = grid of stamp cards: bottle name, price band (€ / €€ / €€€), score stamp, one-line verdict. Detail page = the review (MDX), stamp hero, "what a beginner should know" box, CTA block at the end. These pages are the long-term SEO asset ("[bottle name] review for beginners").

### 5.5 /about

Brunson's attractive-character page. Structure: the epiphany story (why a beginner started a whiskey newsletter — the "I was the guy nodding along at a tasting" arc), what Whiskey Mess promises, what it will never be (sponsored shill, snob content), photo or cartoon avatar of Sandro. Ends in the form.

### 5.6 /thanks

1. "Issue #0 is waiting — one click away." Confirm your email (beehiiv double opt-in) and the Starter Kit lands instantly. Framing the confirm as *unlocking the bribe* is the single biggest lever on opt-in completion rate.
2. SparkLoop referral widget: "Know another whiskey-curious friend?"
3. Follow buttons: TikTok / IG / YouTube.
Order matters: confirm first (deliverability + the bribe), referral second, socials last.

---

## 6. The offer stack (used in hero + final CTA copy)

- **Issue #0: The Whiskey Starter Kit — in your inbox instantly** (the bribe; always lead with it)
- Weekly 5-minute email every Thursday (time-boxed = respect)
- What to buy at every budget (Messesment)
- Label-decoding and basics, minus the ego (Top Shelf)
- Subscribers read issues a week before the public archive (exclusivity)
- Free, unsubscribe anytime, past issues readable before you commit (risk reversal)

---

## 7. Tech spec

- **Stack:** Next.js 15, App Router, TypeScript, Tailwind CSS v4. Deploy on Vercel.
- **Content:** MDX files in `/content/issues` and `/content/messesments`, parsed with `gray-matter` + `next-mdx-remote` (no heavyweight content framework). Frontmatter:

```yaml
# messesment
title: "Glenmorangie 10"
slug: "glenmorangie-10"
date: 2026-08-20
score: 8.4
verdict: "Dangerously sippable"
priceBand: "€€"
bottleImage: "/img/bottles/glenmorangie-10.jpg"
```

- **Signup:** custom form → Next.js route handler (`/api/subscribe`) → beehiiv API v2 `POST /publications/{id}/subscriptions`. API key server-side env var only. Forward `utm_source`, `utm_medium`, `utm_campaign` from the page URL into the beehiiv payload; set `send_welcome_email: true`, `reactivate_existing: true`. The beehiiv welcome email carries the `/issue-0` link — that's the bribe delivery. On success → client-side splash animation → redirect `/thanks`. Do NOT use the beehiiv iframe embed — it can't match the design and drops UTM fidelity.
- **Form states:** loading, success, already-subscribed ("You're in already — go check Thursday's issue"), error ("That didn't pour right. Try again?"). Errors say what happened; no vague apologies.
- **Analytics:** Plausible. GDPR-friendly, cookieless → **no cookie banner**, which is a real conversion win over GA4. Goals: `Signup`, `/issue-0` reads (bribe consumption), archive reads.
- **SparkLoop:** script embed on `/thanks` only.
- **SEO/OG:** per-page metadata; hand-made cartoon OG image for home/sample; later, dynamic OG for messesments via `@vercel/og` (stamp + bottle). `sitemap.xml`, `robots.txt`.
- **Performance:** inline the splash SVGs, `next/font` for all faces, no client-side JS beyond the form and sticky bar. Home should score green on Core Web Vitals on mobile — that's where the traffic is.

**Env vars:** `BEEHIIV_API_KEY`, `BEEHIIV_PUBLICATION_ID`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`.

---

## 8. File structure (target)

```
app/
  layout.tsx          # fonts, nav, footer, Plausible
  page.tsx            # squeeze page
  issue-0/page.tsx    # noindex
  messesments/page.tsx
  messesments/[slug]/page.tsx
  archive/page.tsx
  archive/[slug]/page.tsx
  about/page.tsx
  thanks/page.tsx
  privacy/page.tsx
  api/subscribe/route.ts
components/
  EmailCaptureForm.tsx
  MessesmentStamp.tsx
  MessesmentCard.tsx
  SplashDivider.tsx
  StickerQuote.tsx
  StickyMobileCta.tsx
  CtaBlock.tsx
content/
  issues/*.mdx
  messesments/*.mdx
lib/
  beehiiv.ts
  content.ts
public/img/...
```

---

## 9. Build order (one Claude Code session each)

1. Scaffold + tokens + fonts + layout/nav/footer + splash SVGs.
2. Home squeeze page with placeholder copy from §5.1–5.2.
3. `/api/subscribe` + form states + `/thanks` (SparkLoop placeholder).
4. Content pipeline + `/issue-0` + `/messesments` (+ detail) + `/archive` with seeded MDX files.
5. `/about`, `/privacy`, SEO/OG, Plausible.
6. Polish pass: Messesment stamp perfection, mobile sticky CTA, motion, Lighthouse.

Ship after step 3 if needed — a working squeeze page beats a perfect full site.

---

## 10. Non-negotiables

1. One primary CTA per page: the email form.
2. Issue #0 is subscriber-only, forever — never published, linked publicly, or indexed. The archive stays public (delayed) as proof.
3. Every page ends in a signup form.
4. UTM params reach beehiiv intact.
5. No modal age gate, no cookie banner (Plausible), no beehiiv iframe.
6. Never fake social proof.
7. When it starts looking tasteful and minimal, make it messier.
