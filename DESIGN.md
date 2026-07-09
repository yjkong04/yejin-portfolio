# Design System — yejin-portfolio

## Product Context
- **What this is:** Personal portfolio for Yejin Kong. Introduces her to recruiters, tracks projects.
- **Who it's for:** Recruiters and hiring managers in health-tech / medical AI, scanning fast.
- **Space/industry:** Personal portfolio, ML/biomedical flavored.
- **Project type:** Marketing/editorial single-page site (Next.js 16, Tailwind v4, static).

## Aesthetic Direction
- **Direction:** Editorial-scientific. A scientific journal crossed with a broadsheet front page.
- **Decoration level:** Minimal-intentional. Typography and hairline rules do the work. No blobs, gradients, icons, or decorative shadows.
- **Mood:** A scientist who writes. Serif = writing, mono = data, paper = print, navy = ink. One idea, five expressions.
- **Why:** Yejin's identity is Genome Biology × Sociology. The type system acts out the pairing: serif display carries the humanities half, mono annotation carries the data half.

## Typography
- **Display/Hero:** Fraunces (variable, optical sizing via `axes: ["opsz"]`) — bookish, warm, zero other student portfolios use it. Loaded via next/font, exposed as `--font-fraunces`, used via `.font-display`.
- **Body:** Geist — clean, readable, gets out of the way. Personality lives in display type only.
- **Labels/annotations:** Geist Mono — datelines, section numbers, nav links, tags. Uppercase, tracked wide (`tracking-widest` or `tracking-[0.2em]`).
- **Scale:** masthead up to 9rem (`md:text-[9rem]`, leading 0.95) · section h2 4xl–5xl · principle h3 2xl · body lg · mono labels xs.
- **Rules:** `text-wrap: balance` on h1–h3. Never use Inter/Roboto/Arial as primary.

## Color
- **Approach:** Restrained. One accent, warm neutrals. Color is rare and meaningful.
- **Tokens** (CSS custom properties in `app/globals.css`, mapped to Tailwind via `@theme inline`):
  - `--bg: #faf7f2` warm paper
  - `--surface: #f2ede4` deeper paper (alternating sections)
  - `--border: #e2dbcd` warm hairline
  - `--accent: #1e3a5f` ink navy (user-approved; the only non-neutral)
  - `--accent-hover: #0f2540`
  - `--text: #1c1917` warm ink
  - `--muted: #6f6459` warm gray
- **Rules:** No pure white, no cool slate grays, no default Tailwind blue-500. Selection color = accent on paper.

## Spacing
- **Base unit:** 8px, spacious density.
- **Sections:** `py-24 sm:py-28`, `px-6`, content `max-w-6xl`.
- **Section separation:** hairline top borders (`border-t border-[var(--border)]`) and alternating paper/surface backgrounds — not extra whitespace.

## Layout
- **Approach:** Creative-editorial. Asymmetric `md:grid-cols-[1fr_2fr]` for prose sections; full-width compositions for masthead and index.
- **Section labels:** mono smallcaps `NN — Name` (em dash, not slash).
- **Projects:** full-width index rows (table-of-contents style), not cards. Cards are banned unless the card is the interaction.
- **Hero:** broadsheet masthead — mono dateline, giant serif name, animated hairline rule, italic serif dek + CTAs below the rule.
- **Border radius:** `rounded-sm` on buttons only. Nothing bubbly.

## Motion
- **Approach:** Intentional. Masthead entrance stagger (fade-up, 0.05–0.7s delays), hairline scaleX draw-in, nothing decorative.
- **Rules:** animate `transform`/`opacity` only; framer-motion for entrances; no `transition: all`.

## Voice & Copy
- Copy sounds like Yejin's own writing (direct, self-aware), not web-marketing voice.
- No placeholder content ever ships. No em-dash bans here (site copy may use them), but headings stay short.
- One human signal in the footer ("Elsewhere: tennis, mostly.") — keep exactly one, don't grow a hobbies list.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-07-07 | Initial system created during full rebuild | /design-consultation during editorial rebuild; user approved proposal A |
| 2026-07-07 | Ink navy #1e3a5f kept from quick-win round | User-approved; reads editorial on warm paper |
| 2026-07-07 | Projects as index rows, no thumbnails yet | Text-forward risk accepted; inline figures may come later |
