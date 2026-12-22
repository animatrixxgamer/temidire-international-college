# Final visual and functional QA report — PR #2

Date: 22 December 2026
Repository: `animatrixxgamer/temidire-international-college`
Branch: `freebuff/0ae54df81b146de4e1f00243`
PR: [#2](https://github.com/animatrixxgamer/temidire-international-college/pull/2)
Compared originals: `main` before PR #1 (`6b91bc0`), PR #1 final `de0e38a`, PR #2 branch `0d9ebc9` plus the mobile Timeline fix from this QA.

Recommendation: **GO** for PR #2. See the end of this report for scope and remaining owner-side production checks.

## 1. Final comparison table

| Feature | Original `main` | Current PR #2 | Result |
|---|---|---|---|
| **Homepage** | Hero, marquee, four book-spine school panels with stock hover photos, Why Temidire ribbon, four invented counters, news/events with demo fallbacks, three invented testimonials, stock gallery, gold CTA. | Hero kept. Three confirmed programme panels with emblem-watermark hover and gold accent. Confirmed values ribbon. Three confirmed counters. Homepage history timeline. News/events from database with clear empty notes. Three styled testimonial quote slots (no invented quotes). Six real school photos. Gold CTA kept. All 10 sections present in order on desktop and mobile. | **PASS** |
| **Preloader** | 201-line inline SVG crest drawn stroke by stroke, invented Latin motto `SCIENTIA · ET · VIRTUS`, curtain wipe; plays once per session; skip, hidden-tab skip, ceiling timer. | Official school emblem, drawing gold rings, drifting dashed ring, warm glow, wordmark `TEMIDIRE`, motto `LET YOUR LIGHT SHINE`, curtain wipe into homepage; plays once per session and did not repeat on reload; click skip and ceiling timer retained; test-only once. | **PASS** (uses official emblem and motto; original source files remain in `docs/original-main-files.zip` for Claude's logo integration) |
| **Location section** | Contact page only: OpenStreetMap embed, rounded card, grey filter, spring-animated gold dot, note that campus pin was not confirmed. No Google Maps, no directions button, no landmark buttons. | Same Contact page OpenStreetMap embed, same bbox/layer, rounded card, grey filter, spring-animated gold dot and note. Confirmed address shown. OSM marker removed so no pin is shown as the entrance. Unverified Google coordinates, Get Directions and extra landmark buttons removed. | **PASS** |
| **Statistics** | Four invented values on homepage (`512 students`, `20 years`, `96% WAEC`, `46 teachers`) and three invented alumni counters. | Only three confirmed counters: **1980** Primary School established, **2016** New ownership, **3** Programmes offered. Animated `CountUp`, shown without thousands separators for years. No student, teacher, graduate or result figures. | **PASS** |
| **Testimonials** | Three invented quotes with invented names; default fallback quotes in the carousel component. | No invented quotes or names. Three designed quotation cards for Parent, Alumnus or alumna, Staff member. Each is clearly marked “Quote slot” and “Name and role to be confirmed”. Carousel appears automatically when real approved quotes are added. | **PASS** |
| **Timeline** | Five invented milestones 2006–2025, default fallback in component. | Only confirmed milestones: 1980 Primary School established, 2016 new ownership. Shown on `/about` and the homepage. Gold scroll-drawn spine and spring dots. Second dot fixed on desktop. | **PASS** |
| **Animations** | Reveal, SplitHeading, Lenis smooth scroll, page transitions, custom cursor, marquee, counters, timeline spine, gallery lightbox, preloader, crest SVG. | Navy-and-gold identity and motion system kept. Hero particles/typing caret, marquee, reveal and split headings, ribbon drawing, counters, timeline spine, testimonial carousel, gallery lightbox, preloader rings/glow, page transitions, Lenis and reduced-motion support remain. Split headings now reveal on desktop. | **PASS** |
| **Mobile UI** | Original responsive layout; stock images. | 390×844: no horizontal overflow on all 13 public pages (scrollWidth = clientWidth = 375), no broken images, no hidden headings, hamburger menu opens, preloader emblem fits at 205×205, map and forms fit. One real issue found and fixed: hidden timeline slide-in caused 6px overflow; fixed with `overflow-x-clip`. | **PASS** |
| **Contact page** | OpenStreetMap map, three info cards, WhatsApp button, contact form with fallback. | Confirmed address, working hours, two phones, two emails, WhatsApp `2348025697501`, restored OpenStreetMap card with gold dot and truthful note, form saves to inbox. Contact form tested in browser: 200 and “Message sent”. Invalid API input returns 400. | **PASS** |
| **Footer** | Old brand, single phone/email, stock crest, newsletter text promising a term email, unconfirmed MoE/WAEC/NECO badges. | Official emblem, Temidire Group of Schools, confirmed address, both phones, both emails, working hours, truthful newsletter text (“contact list for future updates. No spam.”), motto and “Nursery · Primary · College” chips; no Facebook or unconfirmed badges. | **PASS** |

## 2. Homepage inspection (top to bottom)

| Section | Present | Notes |
|---|---|---|
| Hero | Yes | “Where curiosity becomes character.” typing caret, particles, gold glow, Apply now and Book a campus visit buttons. |
| Admissions marquee | Yes | Admissions 2026/2027 · Nursery · Primary · College · Oka, Ondo City. |
| School programme panels | Yes | Nursery, Primary, College; desktop book spines and mobile accordion; hover accent/emblem layer. |
| Why Temidire | Yes | Discipline, Hardwork, Excellence with gold ribbon draw. |
| Animated counters | Yes | 1980, 2016, 3; visible after scroll-in. |
| History timeline | Yes | “Rooted in 1980” with confirmed 1980 and 2016 only. |
| News and events | Yes | Database-driven; clear placeholders when no posts/events exist. |
| Testimonials | Yes | “Voices from our school” with three complete quote cards. |
| Gallery strip | Yes | Six genuine school photographs, full gallery link. |
| Admissions CTA | Yes | Gold band with Start an application and Chat on WhatsApp. |
| Footer | Yes | Full confirmed contact details and school updates signup. |

No section disappeared or is shortened. Page height is 6467px desktop and 8304px mobile.

## 3. Opening animation verification

- Official school emblem loaded from `/images/school-emblem.png`.
- Gold drawing outer ring, drifting dashed inner ring, soft gold glow, wordmark `TEMIDIRE`, motto `LET YOUR LIGHT SHINE`.
- Desktop and mobile screenshots show correct centring; mobile emblem measured 205×205px.
- Curtain wipe reveals the homepage; no click blocking after exit.
- Plays once per session (`sessionStorage` key `tmd-preloaded`); reload did not replay it.
- Reduced motion, hidden-tab skip, click-to-skip, 4-second ceiling timer and 900ms exit fallback are in the component.
- Only preview-proxy manifest 403 and headless WebGL warnings appeared in console; no preloader errors.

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

- `npx tsc --noEmit`: exit 0.
- `npm run vercel-build`: exit 0. Build still runs `node scripts/prisma-generate.mjs && next build`; no database push or seed.
- No broken images on any page.
- No missing headings; no hidden split headings after scroll-in.
- No hydration errors, page errors or app console errors on any tested page.
- Preview proxy: `/manifest.webmanifest` returns 403 only through the preview proxy; on localhost it returns 200 `application/manifest+json`. This is a preview-host limitation, not an app fault.
- Headless browser produced harmless WebGL driver performance warnings for the OpenStreetMap iframe on the contact page; not an app error.
- Contact form in browser: saved (HTTP 200), showed “Message sent”. Invalid contact request: 400. Apply with `CRECHE`: 400 with expected enum message.
- Test contact rows created during QA were deleted from the local test database.
- Original-vs-current report and original file ZIP remain in `docs/ORIGINAL-VS-CURRENT-REPORT.md` and `docs/original-main-files.zip`.

## 8. Screenshots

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

## 9. Recommendation

**GO** for merging PR #2. The branch has the restored homepage structure, confirmed counters, complete testimonial quote cards, confirmed history timeline, official-emblem preloader with rings/glow/motto, restored original OpenStreetMap location presentation without an unverified entrance pin, working navigation and forms, clean mobile layout, passing TypeScript and passing production build.

Restrictions observed: PR #2 was not merged, nothing was deployed, production data and credentials were not touched, security improvements remain, and the site was not redesigned. Owner-side production backup and production admin login checks from earlier deployment steps remain owner actions before any production deploy.
