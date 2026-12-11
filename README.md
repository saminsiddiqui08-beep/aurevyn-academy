# AUREVYN Academy

A concept school website and demo platform, project 02 of 07 in the DeltaX Technologies portfolio.

> AUREVYN Academy is a concept school designed by DeltaX Technologies. The people, places, records and photographs are illustrative.

There's no real school behind this. No accreditation, rankings, results, partnerships or testimonials are claimed anywhere. Fees are labelled as illustrative and the contact details are placeholders.

## What's in it

- A public site for a co-educational day school in Dhaka, ages 3 to 18: Home, About, Learning, four stage pages, School Life, Campus, Admissions, News and Stories, Events, Contact, Privacy, Terms and a 404.
- Two complete looks for the public site, Morning and Evening. The first visit picks one from the time in Dhaka (6:00 to 17:59 is Morning) and the choice is remembered.
- A working admissions flow: enquiry and visit forms, a five-step application that saves after every step, a reference like `AUR-27-K4QX`, a status page and a lookup.
- A portal with a demo role picker (no passwords): Parent (Nusrat Rahman), Student (Ayaan Rahman, 7B) and Teacher (Farhan Chowdhury, class teacher of 7B).
- An admin workspace: dashboard, admissions with status changes and history, enquiries, announcements, events, stage and leadership text, site content and settings.
- One data model shared by all of it, stored in the browser, with open tabs kept in sync.

## Motion and effects

The motion idea is "a line being drawn on a map". Every effect has a reduced motion version and a lighter version for weaker devices.

| Moment             | What it does                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First Light        | Once per session on the home page. The monogram draws itself, the node lands, the coordinates tick in, then a chalk veil lifts away along a contour curve. The hero is painted underneath from the first frame, so it doesn't delay LCP. Any key, click, tap or scroll skips it.                                                                                                            |
| Living Atlas hero  | Full-bleed courtyard photo with a slow camera drift. A WebGL shader draws drifting topographic lines that bend around the mouse and ripple once from a tap. A light layer adds sunbeams and dust in the morning and soft lamp glows in the evening, plus a warm glow that follows the pointer. The jali screen and rain tree leaves sit in front and move with the pointer and with scroll. |
| Contour wipe       | Switching Morning and Evening sweeps contour lines across the photo and reveals the other scene behind them, while the whole site moves to the other colour set. The lighter tier uses a plain crossfade.                                                                                                                                                                                   |
| Scroll dive        | On desktop, scrolling out of the hero pushes through the brick screen. The photo fades and Philosophy appears behind it. Phones get a shorter version where the layers separate.                                                                                                                                                                                                            |
| Which stage fits?  | A frosted bar in the hero. Enter a date of birth and it shows the grade and stage for 2027-28, with links to the stage and a prefilled enquiry. On phones it opens as a bottom sheet.                                                                                                                                                                                                       |
| The Pathway        | One line runs through the four stages. On desktop it draws as you scroll, a node travels along it and each stage photo opens through an arch mask when the node arrives. On phones the line runs down the left edge beside stacked cards.                                                                                                                                                   |
| The River Question | A Grade 7 story in four chapters. On desktop the jar of river water grows to fill the screen, then the photos change through wave-shaped masks while field-note lines draw onto them. Phones get simple chapter blocks.                                                                                                                                                                     |
| Field Guide        | A rail of campus spaces you can drag, swipe, scroll with arrow keys or move with buttons. Opening a space grows the card into a detail sheet (GSAP Flip on the full tier). Escape closes it and focus goes back to the card.                                                                                                                                                                |
| Page changes       | A thin contour line crosses the screen and the new page settles in through the View Transitions API.                                                                                                                                                                                                                                                                                        |
| Section tones      | The page background moves between Warm Chalk, Paper Sand and Midnight Ink as you pass sections, using two fixed layers. Dark sections get a slow ink-wash texture that pauses off screen.                                                                                                                                                                                                   |
| Footer wordmark    | A giant AUREVYN that rises into place with a contour line tracing under it.                                                                                                                                                                                                                                                                                                                 |
| Smaller touches    | Buttons with a curved fill and a small magnetic pull on desktop, drawn underlines, card image lifts, an inline tick on valid fields, a route-style progress bar in the application and a reference stamp that presses in when you submit.                                                                                                                                                   |

### Device tiers

`src/motion/tier.ts` picks one of three tiers from reduced motion, data saver, memory, CPU cores, WebGL support and a short frame-time sample.

- `full` gets everything.
- `lite` drops WebGL, particles and the Flip expansion, and uses a crossfade for the day and night switch.
- `static` (reduced motion) shows everything at once with no First Light.

You can force a tier for testing with `localStorage.setItem("aurevyn-tier", "lite")`.

GSAP loads only after the page settles (load plus idle, or the first interaction). Canvases cap the pixel ratio at 1.5 on desktop and 1.25 on touch, and everything that loops pauses off screen or when the tab is hidden.

## Stack

| Need      | Choice                                                                             | Why                                                                                                                    |
| --------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Framework | Next.js 16.5 (App Router, Turbopack) with React 19.3                               | Public pages render on the server. The portal and admin are separate routes, so their code never reaches public pages. |
| Language  | TypeScript 6, strict                                                               |                                                                                                                        |
| Styling   | Tailwind CSS 4 with CSS variables as design tokens                                 |                                                                                                                        |
| Motion    | GSAP 3.15 with ScrollTrigger, SplitText, DrawSVG, MotionPath, Flip and @gsap/react | Loaded lazily in its own chunks.                                                                                       |
| WebGL     | One hand-written fragment shader (`contour-field.ts`)                              | A few kilobytes. No three.js.                                                                                          |
| Scroll    | Native scroll                                                                      | Lenis wasn't needed.                                                                                                   |
| State     | Zustand                                                                            | Mode, demo role, toasts and motion tier.                                                                               |
| Forms     | React Hook Form with Zod (and @hookform/resolvers to connect them)                 | The same schemas check data again in the repositories.                                                                 |
| Storage   | idb-keyval behind repository classes                                               | A real backend could replace the adapter later.                                                                        |
| Icons     | lucide-react                                                                       |                                                                                                                        |
| Charts    | Small hand-built SVG bars                                                          |                                                                                                                        |
| Testing   | Vitest, Playwright, @axe-core/playwright, Lighthouse                               | fake-indexeddb runs the repository tests in Node.                                                                      |

Extras, each with a reason:

- `sharp` resizes and compresses the photos in `scripts/process-images.mjs`.
- `geist`, `@fontsource/instrument-serif` and `@fontsource/hind-siliguri` provide the font files. They're copied into `src/fonts` (Bengali is cut down to the characters actually used) and served with `next/font/local`, so nothing loads from another site.

## Folder map

```
src/
  app/              routes: (site) public pages, portal, admin, og cards, icons
  domain/           types, Zod schemas, statuses, references, grades, dates, metrics, .ics
  data/             seed data, IndexedDB adapter, repositories, tab sync, data hook
  features/         home, learning, campus, admissions, news, portal, admin
  motion/           tokens, GSAP setup, tier detection, site motion, boot scripts
  components/       brand, layout, ui, forms, app (portal and admin pieces)
  i18n/en.ts        every piece of UI and page text, ready for a Bangla file later
  styles/           hero, First Light, sections and app styles
  fonts/            self-hosted font files
public/images       the 35 processed photos
tests/unit          Vitest
tests/e2e           Playwright
scripts/            image processing, Lighthouse, page weight, screenshots
docs/screenshots    phone and desktop screenshots
```

## Install, run, test, build

You need Node 20.9 or newer.

```bash
npm ci
npm run dev            # http://localhost:3000
npm run build && npm start
npm run typecheck
npm test               # unit tests
npm run test:e2e       # end-to-end tests (builds must exist: run npm run build first)
npm run format
```

If Playwright can't download its browsers, point it at an installed Chrome:

```bash
CHROME_PATH=/path/to/chrome npm run test:e2e
```

Set `WEBKIT=1` to add a WebKit run once `npx playwright install webkit` works on your machine.

To process a new set of photos: `npm run images -- path/to/folder`.

## Using the demo

1. Open `/portal` and pick a role. There's no password. The header shows a Demo mode badge and a Switch role link.
2. As the Teacher, set an assignment for 7B. Switch to the Student and it's there. Tick it off and the Teacher's summary updates.
3. As the Administrator, open Admissions, pick an application and move it along. Only the steps the process allows are offered.
4. Fill in the application at `/admissions/apply`, then watch its status page change when the admin updates it, even in another tab.

## What's simulated and where data lives

- Everything is stored in IndexedDB in your browser. Nothing is sent to a server.
- On the first visit to the portal, admin or a form, the database is filled with sample data. Dates are seeded relative to today, so upcoming and past events stay correct.
- Public pages show the built-in sample until the database exists, then read from it, so admin edits appear on the site.
- A `BroadcastChannel` tells other open tabs when something changes.
- "Reset demo data" (portal footer and admin settings) puts the sample back. Admin settings can also export everything as JSON.
- Attendance, progress notes and badges are illustrative. No grades are presented as real.

## Colour contrast

Measured with the WCAG 2 formula.

| Look          | Pairing                               | Colours                | Ratio   | Level |
| ------------- | ------------------------------------- | ---------------------- | ------- | ----- |
| Morning       | Ink text on Warm Chalk                | `#0F1B2D` on `#F7F4EE` | 15.74:1 | AAA   |
| Morning       | Muted text on Warm Chalk              | `#4C566B` on `#F7F4EE` | 6.71:1  | AA    |
| Morning       | Academic Blue links on Warm Chalk     | `#2A47C9` on `#F7F4EE` | 6.73:1  | AA    |
| Morning       | Teal text on Warm Chalk               | `#0B6660` on `#F7F4EE` | 6.20:1  | AA    |
| Morning       | Ink text on Paper Sand                | `#0F1B2D` on `#EADFCC` | 13.11:1 | AAA   |
| Morning       | Muted text on Paper Sand              | `#4C566B` on `#EADFCC` | 5.59:1  | AA    |
| Morning       | Teal text on Paper Sand               | `#0B6660` on `#EADFCC` | 5.16:1  | AA    |
| Morning       | White on Academic Blue (buttons)      | `#FFFFFF` on `#2A47C9` | 7.39:1  | AAA   |
| Morning       | Ink on Marigold (demo badge)          | `#0F1B2D` on `#E8A23A` | 7.95:1  | AAA   |
| Morning       | Danger text on Warm Chalk             | `#9A3B2E` on `#F7F4EE` | 6.29:1  | AA    |
| Morning       | Warning text on Warm Chalk            | `#8A5A00` on `#F7F4EE` | 5.40:1  | AA    |
| Evening       | Chalk text on Evening Ink             | `#F3EEE4` on `#0C1626` | 15.68:1 | AAA   |
| Evening       | Muted text on Evening Ink             | `#A9B3C6` on `#0C1626` | 8.59:1  | AAA   |
| Evening       | Evening Blue links on Evening Ink     | `#8EA2FF` on `#0C1626` | 7.56:1  | AAA   |
| Evening       | Evening Teal on Evening Ink           | `#4FC2B7` on `#0C1626` | 8.40:1  | AAA   |
| Evening       | Marigold on Evening Ink               | `#F0B252` on `#0C1626` | 9.66:1  | AAA   |
| Evening       | Evening Ink on Evening Blue (buttons) | `#0C1626` on `#8EA2FF` | 7.56:1  | AAA   |
| Evening       | Chalk text on raised ink              | `#F3EEE4` on `#13213A` | 13.90:1 | AAA   |
| Dark sections | Chalk text on Midnight Ink            | `#F7F4EE` on `#0F1B2D` | 15.74:1 | AAA   |
| Dark sections | Muted text on Midnight Ink            | `#A9B3C6` on `#0F1B2D` | 8.19:1  | AAA   |

## Test and performance results

All of these were run on a small 2-core Linux machine with headless Chrome.

- Type check: passes.
- Unit tests (Vitest): 67 passed, 0 failed. Schemas, status changes and history, references, Dhaka dates, audience rules, role access, every dashboard metric, the grade helper, `.ics` files, device tiers and IndexedDB round trips.
- End-to-end tests (Playwright, Chromium): 34 passed, 0 failed. Every flow in the brief, plus the hero, Pathway, River story, Field Guide, First Light, reduced motion, the lite tier, sticky ancestors, sideways overflow at 360 to 1920 px, chunk separation and leaked scroll triggers.
- Accessibility (axe, inside the Playwright run): 0 serious or critical issues on every public page in both Morning and Evening, the apply and status pages, every portal dashboard and every admin page.

Lighthouse, mobile, median of three runs:

| Page               | Performance | LCP   | CLS | TBT    | Accessibility | Best practices | SEO |
| ------------------ | ----------- | ----- | --- | ------ | ------------- | -------------- | --- |
| Home               | 74          | 1.1 s | 0   | 960 ms | 100           | 100            | 100 |
| Primary stage page | 82          | 2.5 s | 0   | 620 ms | 100           | 100            | 100 |
| Admissions         | 85          | 1.8 s | 0   | 570 ms | 100           | 100            | 100 |
| Apply              | 90          | 0.9 s | 0   | 390 ms | 100           | 100            | 100 |

Home page weight on a phone: 511 KB on first load (235 KB JavaScript, 107 KB fonts, 87 KB images). Another 408 KB loads after the page settles: the second hero scene, the depth layers, GSAP and the photos that scroll into view. That's 919 KB in total.

What didn't meet the target, honestly:

- Total blocking time is higher than I'd like. Lighthouse slows the CPU four times on top of this already slow machine, so a fast laptop will see lower numbers, but hydrating a long home page still costs time.
- One of the three home page runs measured LCP at 4.5 s. The other two measured 1.1 s. The swing comes from this machine, but it's worth checking on the live Vercel link with PageSpeed Insights.
- The stage page LCP sits right on the 2.5 s line.

## Known limitations

- WebKit and Firefox weren't run here because their browsers couldn't be downloaded on this machine. The Playwright config has a WebKit project ready (`WEBKIT=1`).
- The Chrome trace at 4x slowdown wasn't recorded. The Lighthouse runs above use the same 4x slowdown.
- Data lives in one browser only. Clearing site data, private windows or another device all start fresh from the sample.
- English only for now. All text is in `src/i18n/en.ts`, so a Bangla file can sit next to it later.
- Events and stories created in the admin open through a client-rendered page, so they don't have their own social preview image.
