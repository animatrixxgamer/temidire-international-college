# Final visual and functional QA report — PR #2

Date: 22 December 2026
Repository: `animatrixxgamer/temidire-international-college`
Branch: `freebuff/0ae54df81b146de4e1f00243`
PR: [#2](https://github.com/animatrixxgamer/temidire-international-college/pull/2)
Compared originals: `main` before PR #1 (`6b91bc0`), PR #1 final `de0e38a`, PR #2 branch commits `9bfebc0` → `0d9ebc9` → `0ad7acb` → `6c8f481`.

Recommendation: **GO** for PR #2. See the end of this report for scope and remaining owner-side production checks.

## 1. Final comparison table

| Feature | Original `main` | Current PR #2 | Result |
|---|---|---|---|
| **Homepage** | Hero, marquee, four book-spine school panels with stock hover photos, Why Temidire ribbon, four invented counters, news/events with demo fallbacks, three invented testimonials, stock gallery, gold CTA. | Hero kept. Three confirmed programme panels with emblem-watermark hover and gold accent. Confirmed values ribbon. Three confirmed counters. Homepage history timeline. News/events from database with clear empty notes. Three styled testimonial quote slots (no invented quotes). Six real school photos. Gold CTA kept. All 10 sections present in order on desktop and mobile. | **PASS** |
| **Preloader** | 201-line inline SVG crest drawn stroke by stroke, invented Latin motto `SCIENTIA · ET · VIRTUS`, curtain wipe; plays once per session; skip, hidden-tab skip, ceiling timer. | Gold line-sketch crest (`CrestSketch.tsx`) drawn with 11 paths, four drawing gold rings, drifting dashed ring, soft glow, six gold dust particles, wordmark `TEMIDIRE GROUP OF SCHOOLS`, motto `LET YOUR LIGHT SHINE`, curtain wipe into homepage. Plays once per session; click skip, reduced-motion static view and ceiling timer retained. | **PASS** (uses the supplied gold-sketch preloader patch; original source files remain in `docs/original-main-files.zip`) |
| **Location section** | Contact page only: OpenStreetMap embed, rounded card, grey filter, spring-animated gold dot, note that campus pin was not confirmed. No Google Maps, no directions button, no landmark buttons. | Same Contact page OpenStreetMap embed, same bbox/layer, rounded card, grey filter, spring-animated gold dot and note. Confirmed address shown. OSM marker removed so no pin is shown as the entrance. Added Map/Satellite choice and optional “Open in Google Maps” / “Open in OpenStreetMap” links. | **PASS** |
| **Statistics** | Four values on homepage (`512 Students`, `20 Years of excellence`, `96% WAEC credit passes`, `46 Qualified teachers`) in a four-column `CountUp` band. | **Restored from baseline `6b91bc0` on owner request:** same four-column layout, animation, structure and original figures. The temporary “Confirmed facts about our school” section with 1980 / 2016 / 3 was removed from the homepage. | **PASS** (original first-version section restored) |
| **Testimonials** | Three invented quotes with invented names; default fallback quotes in the carousel component. | No invented quotes or names. Three designed quotation cards for Parent, Alumnus or alumna, Staff member. Each is clearly marked “Quote slot” and “Name and role to be confirmed”. Carousel appears automatically when real approved quotes are added. | **PASS** |
| **Timeline** | Five invented milestones 2006–2025, default fallback in component. | Only confirmed milestones: 1980 Primary School established, 2016 new ownership. Shown on `/about` and the homepage. Gold scroll-drawn spine and spring dots. Second dot fixed on desktop. | **PASS** |
| **Animations** | Reveal, SplitHeading, Lenis smooth scroll, page transitions, custom cursor, marquee, counters, timeline spine, gallery lightbox, preloader, crest SVG. | Navy-and-gold identity and motion system kept. Hero particles/typing caret, marquee, reveal and split headings, ribbon drawing, counters, timeline spine, testimonial carousel, gallery lightbox, gold-sketch preloader with rings/glow/gold dust, page transitions, Lenis and reduced-motion support remain. Split headings now reveal on desktop. | **PASS** |
| **Mobile UI** | Original responsive layout; stock images. | 390×844: no horizontal overflow on all 13 public pages (scrollWidth = clientWidth = 375), no broken images, no hidden headings, hamburger menu opens, preloader gold-sketch crest fits at 208×208, map and forms fit. One real issue found and fixed: hidden timeline slide-in caused 6px overflow; fixed with `overflow-x-clip`. | **PASS** |
| **Contact page** | OpenStreetMap map, three info cards, WhatsApp button, contact form with fallback. | Confirmed address, working hours, two phones, two emails, WhatsApp `2348025697501`, restored OpenStreetMap card with gold dot and truthful note, form saves to inbox. Contact form tested in browser: 200 and “Message sent”. Invalid API input returns 400. | **PASS** |
| **Footer** | Old brand, single phone/email, stock crest, newsletter text promising a term email, unconfirmed MoE/WAEC/NECO badges. | Official emblem, Temidire Group of Schools, confirmed address, both phones, both emails, working hours, truthful newsletter text (“contact list for future updates. No spam.”), motto and “Nursery · Primary · College” chips; no Facebook or unconfirmed badges. | **PASS** |

## 2. Homepage inspection (top to bottom)

| Section | Present | Notes |
|---|---|---|
| Hero | Yes | “Where curiosity becomes character.” typing caret, particles, gold glow, Apply now and Book a campus visit buttons. |
| Admissions marquee | Yes | Admissions 2026/2027 · Nursery · Primary · College · Oka, Ondo City. |
| School programme panels | Yes | Nursery, Primary, College; desktop book spines and mobile accordion; hover accent/emblem layer. |
| Why Temidire | Yes | Discipline, Hardwork, Excellence with gold ribbon draw. |
| Animated counters | Yes | Original first-version band restored: 512 Students, 20 Years of excellence, 96% WAEC credit passes, 46 Qualified teachers. |
| History timeline | Yes | “Rooted in 1980” with confirmed 1980 and 2016 only. |
| News and events | Yes | Database-driven; clear placeholders when no posts/events exist. |
| Testimonials | Yes | “Voices from our school” with three complete quote cards. |
| Gallery strip | Yes | Six genuine school photographs, full gallery link. |
| Admissions CTA | Yes | Gold band with Start an application and Chat on WhatsApp. |
| Footer | Yes | Full confirmed contact details and school updates signup. |

No section disappeared or is shortened. Page height is 6467px desktop and 8304px mobile.

## 3. Opening animation verification

- Gold line-sketch crest (`src/components/motion/CrestSketch.tsx`): 11 SVG paths for the shield, cap, flame, torch, book, pen, ribbon and laurel branches; 4 drawing gold rings; drifting dashed ring; soft gold glow; six gold dust particles.
- Wordmark `TEMIDIRE GROUP OF SCHOOLS` and motto `LET YOUR LIGHT SHINE`. The wordmark wraps to two lines on mobile.
- Desktop and mobile screenshots show correct centring; mobile crest is 208×208px and the overlay width equals the 375px viewport with no horizontal overflow.
- Curtain wipe reveals the homepage; no click blocking after exit.
- Plays once per session (`sessionStorage` key `tmd-preloaded`); direct test showed `tmd-preloaded=1` and reload did not show the overlay again.
- Timing: 3200ms hold, 900ms exit wipe, 4-second hard ceiling, click-to-skip, hidden-tab skip and reduced motion retained. Reduced motion shows the static sketch and dismisses quickly.
- Only preview-proxy manifest 403 and headless WebGL warnings appeared in console; no app or preloader errors.

## 4. Location section verification

- Original location appeared **only on the Contact page** (`src/app/contact/page.tsx`).
- Original design: OpenStreetMap iframe (`bbox=4.79,7.05,4.89,7.14`, `layer=mapnik`), rounded card, grey filter, spring-animated gold dot, note that the exact pin was unconfirmed.
- Original had no Google Maps embed, no directions button and no landmark buttons. The correction branch had added a Google Maps embed with an unverified coordinate pin and directions. Those were removed.
- PR #2 now shows the original map card, grey filter, animated gold dot and honest note with the confirmed address: No. 6, Ola-Oluwa Street, Indico Junction, Oka, Ondo, Ondo State, Nigeria.
- OSM `marker` parameter is removed, so no map pin is shown as the school entrance.
- Verified in rendered page: iframe title “Map of Ondo Town”, correct OSM src, gold dot present, confirmed address present, zero Google Maps links or Get Directions buttons.

## 5. Other pages inspected (desktop 1366×900 and mobile 390×844)

| Page | Status | Desktop overflow / broken images / hidden headings | Mobile overflow / broken images / hidden headings | Old placeholder content or Creche |
|---|---|---|---|---|
| `/` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/about` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/about/leadership` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/admissions` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/admissions/apply` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none; form has NURSERY, PRIMARY, SECONDARY only |
| `/schools` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/gallery` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/news` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/contact` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/transport` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/academics` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/student-life` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |
| `/alumni` | 200 | 0 / 0 / 0 | 0 / 0 / 0 | none |

Titles are correct on every page. Header and footer navigation links resolved to 200. Mobile menu opened on 390px viewport.

## 6. Defect found and fixed in this QA

**Mobile horizontal overflow from timeline hidden state.**
`src/components/motion/Timeline.tsx` slid the second milestone in from `x: 30`. Before scroll-in, that hidden element extended 6px past the mobile viewport (scrollWidth 381 vs clientWidth 375), producing a horizontal scrollbar, including during the preloader. Added `overflow-x-clip` to the timeline `<ol>`. Re-test: mobile initial and final scrollWidth = 375 = clientWidth on home, about and all other pages; no overflow elements.

## 7. Technical and functional checks

- `npx tsc --noEmit`: exit 0 on the latest PR #2 commit.
- `npm run vercel-build`: exit 0 on the latest PR #2 commit (full production build after `0d9ebc9`, the mobile Timeline fix and the gold-sketch preloader patch). Build still runs `node scripts/prisma-generate.mjs && next build`; no database push or seed.
- No broken images on any page.
- No missing headings; no hidden split headings after scroll-in.
- No hydration errors, page errors or app console errors on any tested page.
- Preview proxy: `/manifest.webmanifest` returns 403 only through the preview proxy; on localhost it returns 200 `application/manifest+json`. This is a preview-host limitation, not an app fault.
- Headless browser produced harmless WebGL driver performance warnings for the OpenStreetMap iframe on the contact page; not an app error.
- Contact form in browser: saved (HTTP 200), showed “Message sent”. Invalid contact request: 400. Apply with `CRECHE`: 400 with expected enum message.
- Test contact rows created during QA were deleted from the local test database.
- Original-vs-current report and original file ZIP remain in `docs/ORIGINAL-VS-CURRENT-REPORT.md` and `docs/original-main-files.zip`.

## 8. PR #2 contents, security and Vercel preview

- PR #2 branch commits: `9bfebc0` (homepage restoration), `0d9ebc9` (original location restoration, report and original-files ZIP), `0ad7acb` (mobile Timeline overflow fix and final QA report), `6c8f481` (gold line-sketch preloader from the supplied patch).
- All restoration changes in this report are in PR #2: confirmed homepage sections, counters, timeline, testimonial quote slots, gold-sketch preloader, restored OpenStreetMap location presentation and mobile Timeline fix.
- Security and database protections: no change from `main`/PR #1 in `src/lib/auth.ts`, `src/lib/auth-server.ts`, `src/lib/guards.ts`, `src/middleware.ts`, admin backup/restore routes, Prisma schema, API route validation, `scripts/prisma-generate.mjs` or `package.json`. PR #2 changes are limited to public UI/content components, docs and screenshots. `vercel-build` still runs no schema push, migration or seed.
- Vercel preview: the preview is protected by Vercel Authentication, so anonymous page access redirects to login. Verification uses the Vercel commit status and deployment link attached to the latest PR #2 commit on GitHub, plus the Vercel “Deployment has completed” status.

## 8b. Owner follow-up fixes (22 Dec 2026)

- **Facility images:** `ImageReveal` applied `clip-path: inset(0 100% 0 0)` to the same element it observed, so the reveal never fired and every photo stayed fully clipped. Fixed in `src/components/motion/primitives.tsx` by observing the unclipped wrapper and applying the wipe to an inner layer. Verified on `/about` desktop 1366×900 and mobile 390×844: Chemistry laboratory (`science-lab.webp`, 1152×864), Physics laboratory (`physics-lab.webp`, 1152×864), Computer laboratory (`computer-lab.webp`, 1152×864) and Library (`library.webp`, 1152×863) all load with clip `inset(0%)`. The other two About photos (`school-bus.webp`, `assembly.webp`) use the same fixed component.
- **Leadership names:** `src/app/about/leadership/page.tsx` now shows only the confirmed leadership: Pastor Dayo Babatunde (Proprietor), Mr Femi Olayemi (Principal), Dr. (Mrs.) Yetunde Dada (School Administrator, official photo and supplied biography). The public database-driven staff directory is temporarily hidden until the school confirms names and roles; no replacement names were invented and no database records were changed. Verified `/about/leadership`: confirmed names present, old conflicting names absent, notice shown, no horizontal overflow.
- **Homepage statistics:** `src/content/siteContent.ts` and `src/app/page.tsx` restore the original baseline `6b91bc0` numbers band and markup. Verified `/` desktop and mobile: counters show 512, 20, 96%, 46 and “Confirmed facts about our school” is gone.
- **Map choices:** `src/app/contact/page.tsx` keeps the OpenStreetMap default and adds Map/Satellite buttons plus “Open in Google Maps” and “Open in OpenStreetMap” links. Verified desktop and mobile; Satellite switches the iframe to the Google satellite embed centred on Ondo Town. No entrance pin is claimed.
- **Checks:** `npx tsc --noEmit` exit 0; `npm run vercel-build` exit 0 on the new commit. No changes to auth, admin actions, API routes, Prisma schema, scripts or database data.
- **Files changed:** `src/components/motion/primitives.tsx`, `src/app/about/leadership/page.tsx`, `src/app/page.tsx`, `src/content/siteContent.ts`, `src/app/contact/page.tsx`, plus this report and the comparison report.

## 9. Screenshots

### Desktop homepage
![Desktop homepage](screenshots/final-homepage-desktop.jpg)

### Mobile homepage
![Mobile homepage](screenshots/final-homepage-mobile.jpg)

### Preloader — desktop
![Preloader desktop](screenshots/final-preloader.jpg)

### Preloader — mobile
![Preloader mobile](screenshots/final-preloader-mobile.jpg)

### Location section
![Location section](screenshots/final-location.jpg)

### Testimonial section
![Testimonial section](screenshots/final-testimonials.jpg)

## 10. Recommendation

**GO** for merging PR #2. The branch has the restored homepage structure, confirmed counters, complete testimonial quote cards, confirmed history timeline, gold line-sketch preloader with rings/glow/gold dust/motto, restored original OpenStreetMap location presentation without an unverified entrance pin, working navigation and forms, clean mobile layout, passing TypeScript and passing production build.

Restrictions observed: PR #2 was not merged, nothing was deployed, production data and credentials were not touched, security improvements remain, and the site was not redesigned. Owner-side production backup and production admin login checks from earlier deployment steps remain owner actions before any production deploy.
