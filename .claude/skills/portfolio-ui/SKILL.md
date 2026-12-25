---
name: portfolio-ui
description: Design and engineering standards for this portfolio. Use it for any change to UI, UX, styling, layout, animation, content, mobile behaviour, festival greetings, /arena or /play, even if the request is small.
---

# Portfolio UI

Work like a senior product engineer: clear first, fast second, delightful third.
The visitor is usually a recruiter on a phone with one minute. They must learn who
this is, what he does and how to reach him without scrolling far.

## Project
Next.js App Router, Once UI (Magic Portfolio), Vercel, npm. No separate server.
Content lives in `src/app/resources/content.js`, routes and theme in `config.js`.
Public routes must be listed in `routes`, or they show "not found".

## Workflow
1. Read the files involved and say what you will change and why.
2. Make one focused change on a branch. Reuse Once UI components.
3. Run `npm run build`. Check 320, 390, 768 and 1366 px in dark and light.
4. Report what you verified and what you could not. Don't push to main unasked.

## Design system — White & Sunset Coral
Latest user preference supersedes the earlier copper/emerald and full-burgundy card designs.
Light mode is predominantly white (#FFFFFF) with burgundy text (#351016), muted
burgundy secondary text (#7A3B40), and faint blush gradients. Avoid large solid
burgundy panels. Keep the page open, with space between sections and subtle borders.

Reference palette: #351016, #A52E36, #E25454, #FF806A, #FFB29D, #FFE5DE.
Use the lighter coral shades for decorative highlights, not small text on white.
Use accessible burgundy-to-rose gradients selectively on display text and names;
body text remains a solid readable color. Dark mode uses charcoal-wine gradients
and blush text, with restrained glows.

Source of truth: `src/once-ui/tokens/palette.scss` for colors and `src/app/vivid.scss`
for shared gradient surfaces, headings and interaction finishes. Use these tokens
across all pages, including articles, games, navigation, forms and footer.

Fonts are bundled in `public/fonts` and loaded with `next/font/local` in config.js.
Typography: Geist variable sans-serif across names, headings, body and controls.
Use 600–650 for headings, 400 for body, 500–600 for controls; keep Geist Mono for
code. Do not reintroduce Unbounded or a separate decorative signature font.
Headings use modest negative tracking (-.03 to -.045em), body uses normal tracking
and comfortable line height (1.6–1.8). Prefer sentence case and 16px body copy.

Hover: subtle 2–4px lift, softly stronger shadow/border, and gradient movement on
selected headings. Give keyboard users visible focus. Respect reduced motion and
avoid perpetual floating/shimmer. Hovering one button must not restyle its siblings.
Technology logos retain recognizable brand colors on glossy light tiles; original
photos and semantic success/error colors remain intact.

Preserve factual content and user edits. API monitoring remains in development;
never invent metrics or project URLs. Save theme preferences and keep both themes usable.

## UX rules
- Name is always "Arunpranav KS". One plain hero sentence, then projects.
- A project shows problem, action, result and a diagram.
- Every control: 44x44 px target, visible focus, loading and error states.
- Contrast at least 4.5:1 for text. Alt text on meaningful images.
- Animate to explain something, under 400 ms, and respect reduced motion.
- Resize images before committing and strip GPS metadata.

## Truth and safety
Don't invent achievements, numbers or links; ask. Don't publish employer security
tooling or secrets. Authentication uses signed, expiring, httpOnly cookies.

## Festival greetings
`src/components/Festival.tsx` shows one dismissible greeting per day, by India time.
Use the compact editorial design in `Festival.module.scss`: Geist typography,
subtle abstract emerald curves, a small author credit, and a quiet glass finish.
Avoid cartoon festival icons, oversized signatures, bright decorative stars,
and large illustrated greeting cards. Keep every greeting within Midnight Emerald.
Provide a labeled close control, Escape/backdrop dismissal, and a 44 px minimum
button target. Preserve the daily India-time scheduling and preview behavior.
Preview with `?festival=diwali`. Each December, add next year's moving dates from
the official Tamil Nadu holiday list; never guess them. Keep art original.

## Done means
Build passes, no sideways scroll, keyboard works, no console errors.