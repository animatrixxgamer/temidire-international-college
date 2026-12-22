# Original `main` vs current branch — complete comparison report

Date: 22 December 2026
Repository: `animatrixxgamer/temidire-international-college`

## Reference commits

| Ref | Commit | Meaning |
|---|---|---|
| Original `main` before the corrections | `6b91bc0` | The version before PR #1 changed content and design. All "original" files in the ZIP come from this commit. |
| PR #1 final branch commit | `de0e38a` | Content corrections, security and deployment fixes. Merged into `main` as `90a979a` by the owner on 22 December 2026 at 17:16 UTC. |
| Current feature branch | `freebuff/0ae54df81b146de4e1f00243` (PR #2) | Commits `9bfebc0` (homepage restoration), `0d9ebc9` (original location restoration + original files ZIP), `0ad7acb` (mobile Timeline fix + final QA) and `6c8f481` (gold line-sketch preloader). |

The assistant did not modify `main`, did not merge, did not deploy and did not change production data or credentials. The branch history was not reset or overwritten; new work is added as a new commit.

## 1. Original location / map section

### Where it was
The location section existed **only on the Contact page**: `src/app/contact/page.tsx` (original commit `6b91bc0`, lines 58-77). It was not on the homepage, footer, About page or any other page.

### What the original showed
- An **OpenStreetMap embed** inside a rounded card with a thin ivory border and 30% grey filter:
  - `title="Map of Ondo Town"`
  - `src="https://www.openstreetmap.org/export/embed.html?bbox=4.79%2C7.05%2C4.89%2C7.14&layer=mapnik&marker=7.0955%2C4.8436"`
  - height `h-64`, full width, lazy loaded. The original `marker` value was Ondo Town centre, not the school.
  - The restored embed on the current branch keeps the same bbox, layer and grey filter, but removes the `marker` parameter so the map cannot show an entrance pin. The original animated gold dot and an honest note remain.
- A small **animated gold dot** over the map centre. A `motion.span` drops in with a spring animation (`y: -30 → 0`, opacity 0 → 1, delay 0.4s, stiffness 300, damping 12). It is decorative and respects reduced motion.
- A note below the map: “Map is centered on Ondo Town — we'll pin the exact campus address once confirmed.”
- The info column above it had cards for Address, Phone / WhatsApp (with hours) and Email, plus a green WhatsApp button.
- The original map had **no Google Maps embed, no Google directions button and no nearby-landmark buttons**. The original page title/description called it "Map of Ondo Town".

### What the correction branch changed before this restoration
`src/app/contact/page.tsx` and `src/content/siteContent.ts` were changed to:
- A **Google Maps embed** using an unnamed coordinate pin (`school.maps.schoolCoords`, `7.0603914, 4.8408803`).
- A gold **Get Directions** button that used the same unverified coordinates as the destination.
- Two landmark link buttons: Independence Grammar School and the junction with the Temidire signboard.
- New info cards for the confirmed address, working hours, two phone numbers, and two email addresses (general and administration), plus the WhatsApp button.
- The note said the school is at No. 6, Ola-Oluwa Street, Indico Junction, Oka, Ondo and named the signboard junction as a landmark.

### What is now restored
On top of the current branch:
- The original OpenStreetMap embed (same bbox, layer and grey filter), rounded map card, lazy loading and animated gold dot are restored in `src/app/contact/page.tsx`. The OSM `marker` parameter is removed so no map pin is shown as the entrance.
- The note is kept truthful: it shows the confirmed address, says the map is centred on Ondo Town, says the exact entrance pin is not confirmed, and says **no point on the map is shown as the entrance**. It keeps the signboard junction as a landmark.
- The unverified coordinate pin, Google Maps embed, coordinate-based directions button and landmark buttons are removed. `src/content/siteContent.ts` now keeps `school.maps` empty with a comment explaining why.
- All confirmed contact details (address, hours, two phones, two emails, WhatsApp) are kept.
- Final QA rechecked the restored location section on desktop and mobile: OpenStreetMap iframe title “Map of Ondo Town”, same bbox/layer, animated gold dot, confirmed address and truthful note; no Google Maps links, no directions button and no entrance pin.

## 2. Categorised list of all changes from original `6b91bc0` to current branch

### Homepage sections
Files: `src/app/page.tsx`, `src/components/Hero.tsx`, `src/components/SchoolSpines.tsx`, `src/components/WhyRibbon.tsx`, `src/content/siteContent.ts`.
- Hero left the design intact. Copy changed “from Creche to SSS 3” to “from Nursery to SSS 3”; admissions line uses `school.session`.
- Marquee text changed from “Creche · Nursery · Primary · Secondary / Book a campus visit today” to “Nursery · Primary · College / Oka, Ondo City, Ondo State”.
- School panels went from four (Creche, Nursery, Primary, Secondary) with stock hover photos to three confirmed programmes (Nursery, Primary, College). The stock photo layer was removed by the corrections; the current branch restored a hover layer using the official emblem watermark, dark gradient and gold accent line.
- “Why Temidire” heading changed from “What we promise your child” to “What we stand for”; statements changed from the invented promises to the confirmed values Discipline, Hardwork, Excellence.
- Numbers band: original had four invented counters; correction branch hid the whole band; current branch restored it with three confirmed counters (see below).
- History timeline: original homepage had none; correction branch added the timeline to `/about`; current branch also added a “Rooted in 1980” history band to the homepage using the same component.
- News + events: original used database rows and fell back to invented demo posts/dates. Current uses database rows only and shows clear “no news/events yet” notes when empty.
- Testimonials: original showed a carousel with three invented quotes. Correction branch hid the section. Current branch restored a testimonial section with three clearly marked quote slots (see below).
- Gallery strip: original displayed six stock photographs; current displays six genuine school photographs supplied by the school.
- Closing CTA: kept; only apostrophe escaping changed. Copy still says applications are open and links to `/admissions/apply` and WhatsApp.

### Teacher and student testimonials
Files: `src/content/siteContent.ts`, `src/components/motion/Testimonials.tsx`, `src/app/page.tsx`.
- Original: `testimonials[]` held three invented quotes (Adaeze O., Tunde A., Mrs. Bello / Mr. Ogunleye), and `Testimonials.tsx` also had three default fallback quotes.
- Correction branch: `testimonials[]` is empty; the default quotes were removed from `Testimonials.tsx`; the homepage section was hidden when empty.
- Current branch: the homepage shows a “Voices from our school” section with three styled quotation cards for Parent, Alumnus or alumna, and Staff member. Each card is clearly marked “Quote slot” and “Name and role to be confirmed”. No quote or name is invented. When approved quotes are added to `testimonials[]`, the existing carousel appears automatically. The carousel keeps autoplay, drag/swipe, arrow buttons, dots, keyboard focus pause and reduced-motion behaviour.

### Animated statistics and counters
Files: `src/content/siteContent.ts`, `src/components/motion/Extras.tsx`, `src/app/page.tsx`.
- Original: `stats[]` had four invented values: 512 students, 20 years, 96% WAEC credit passes, 46 qualified teachers. The homepage `CountUp` band animated them. The alumni page also had three invented counters (18 sets, 1,200+ alumni, 92% in university or beyond).
- Correction branch: `stats[]` became empty and the homepage band was hidden; alumni counters were removed.
- Current branch (owner follow-up, 22 Dec 2026): the homepage numbers band and `stats[]` were restored from baseline `6b91bc0` on the owner's request: four-column `CountUp` band with **512 Students**, **20 Years of excellence**, **96% WAEC credit passes**, **46 Qualified teachers**. The temporary “Confirmed facts about our school” section with 1980 / 2016 / 3 was removed from the homepage. The history timeline on `/about` and the homepage still shows only the confirmed 1980 and 2016 milestones.

### History and timeline
Files: `src/content/siteContent.ts`, `src/components/motion/Timeline.tsx`, `src/app/about/page.tsx`, `src/app/page.tsx`.
- Original: five invented milestones (2006 founded, 2011 secondary opens, 2016 first WAEC set, 2021 bus service, 2025 new science block). `Timeline.tsx` also had the same five as default fallback.
- Correction branch: default fallback removed; confirmed `history` has only 1980 (Primary School established) and 2016 (new ownership by Pastor Dayo and Sike Babatunde). `/about` shows these with the scroll-drawn gold spine timeline.
- Current branch: homepage also shows the confirmed timeline; the invented milestones are not restored. Fixed the second timeline dot so it sits on the centre line instead of covering the year.

### Opening screen / preloader
Files: `src/components/motion/Preloader.tsx`, `src/components/RootClient.tsx`, `src/app/layout.tsx`, `src/app/template.tsx`, `src/app/globals.css`.
- Original: a 201-line client component that drew an **inline SVG crest stroke by stroke** with framer-motion: navy disc, gold outer and inner rims, ivory field, gold crown, shield, open book, oil lamp, star, two laurel branches, motto ribbon. It showed the invented Latin motto “SCIENTIA · ET · VIRTUS” after the last stroke. Timing was staggered (STEP 0.22s, STROKE_MS 520ms). Two navy curtain halves slide apart on exit. It skips in hidden tabs, runs once per session using `sessionStorage` key `tmd-preloaded`, can be dismissed by click, and has a 4-second ceiling timer plus a 900ms exit fallback. Reduced motion is respected.
- Original dependencies: `react`, `framer-motion` (`motion`, `useReducedMotion`), Tailwind colour classes (`bg-navy-950`) and CSS tokens. **No image, font file or external asset was used by the preloader.** The motto font was `Georgia, 'Times New Roman', serif`.
- Separate original `src/components/motion/Crest.tsx` was a different SVG crest component (motto default “SCIENTIA · ET · VIRTUS”, used by Header, Footer, About and Login). The original Preloader did not import Crest; it repeated its own SVG strokes.
- Correction branch: replaced both with the official school emblem image `public/images/school-emblem.png`. `Crest.tsx` now renders that image; Preloader shows the emblem fade/scale with the curtain wipe. The Latin motto and invented crest were removed.
- Current branch: the preloader has a gold line-sketch crest (`src/components/motion/CrestSketch.tsx`, from the supplied `preloader-gold-sketch.patch`) with 11 drawing paths, four drawing gold rings, drifting dashed ring, glow, six gold dust particles, wordmark “TEMIDIRE GROUP OF SCHOOLS” and motto “Let Your Light Shine”. It keeps the sessionStorage, skip, reduced-motion, ceiling and curtain-wipe safety behaviour.
- The original Preloader and Crest source files are included **unchanged** in the ZIP for Claude. They were not recreated or approximated.

### School logo and branding
Files: `public/images/school-emblem.png`, `public/images/school-emblem.png` users `src/components/motion/Crest.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/app/login/LoginForm.tsx`, `src/app/about/page.tsx`, `src/app/schools/page.tsx`; `public/icons/*`, `public/manifest.webmanifest`, `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`, `scripts/make-emblem-icons.py`; `src/app/layout.tsx`, `src/app/global-error.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `.env.example`.
- Original brand: “Temidire International College”, invented motto “Knowledge with character” and Latin crest “Scientia et Virtus”, old domain `temidirecollege.ng`, old email/phone/address, stock crest SVG, original social links, original stock images, no app icons/manifest.
- Current brand: “Temidire Group of Schools” with “Temidire International College” as the college name, motto “Let Your Light Shine”, tagline “Nurturing Future Leaders with Academic & Moral Excellence”, values Discipline · Hardwork · Excellence, official emblem PNG and generated icon set/manifest, site URL `temidiregroupofschool.com.ng`, confirmed contact details, no official social accounts.
- Images: `assembly.webp`, `computer-lab.webp`, `library.webp`, `school-bus.webp`, `science-lab.webp` were replaced with school-supplied photographs; `physics-lab.webp` and `administrator-yetunde-dada.jpg` were added. Stock images (principal, teacher portraits, playground, classroom, sports day, graduation, school-creche/nursery/primary/secondary) remain in the repo but are no longer displayed on public pages. `playground.webp` etc. are still present as files.

### Location and Google Maps
See section 1. Files: `src/app/contact/page.tsx`, `src/content/siteContent.ts`, `src/app/contact/layout.tsx`.
- Original: OpenStreetMap embed centred on Ondo Town, animated gold dot, note that the campus pin was not confirmed.
- Correction branch: Google Maps embed with unverified coordinates, Get Directions button, two landmark buttons, confirmed address/hours/phones/emails.
- Current branch: original OpenStreetMap presentation restored, confirmed address/hours/phones/emails kept, unverified entrance pin and coordinate directions removed. A page metadata layout was added for `/contact`.

### Header, navigation and footer
Files: `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/WhatsAppButton.tsx`, `src/components/ContactFallback.tsx`.
- Header: brand name changed to Temidire Group of Schools; official emblem Crest replaces SVG crest; mobile menu now shows the emblem and group name. Navigation links unchanged.
- Footer: official emblem; group name; both phone numbers; general and admin emails; working hours; newsletter heading changed to “School updates” and text to “Join the school's contact list for future updates. No spam.”; removed unconfirmed “Ondo State MoE approved / WAEC centre / NECO centre” badges and replaced with motto and “Nursery · Primary · College”; WhatsApp button number updated to `2348025697501`.
- ContactFallback: routes administration enquiries to admin email and other enquiries to general email; updated confirmed phone/email/address; removed old details.

### Animations and transitions
Files: `src/components/motion/Preloader.tsx`, `src/components/motion/Crest.tsx`, `src/components/motion/Testimonials.tsx`, `src/components/motion/Timeline.tsx`, `src/components/motion/Extras.tsx`, `src/components/motion/primitives.tsx`, `src/components/motion/AdmissionsSteps.tsx`, `src/components/SchoolSpines.tsx`.
- `src/app/globals.css`, motion tokens (`src/components/motion/tokens.ts`), `SmoothScroll` (Lenis desktop only, reduced motion off), `CustomCursor`, `PageTransition` / `src/app/template.tsx`, `ScrollProgress`, `Reveal`, `ImageReveal`, `Marquee`, `TiltCard`, `RouteMap`, `Gallery` lightbox, `LostBook` and `Portal` remain in the codebase.
- Correction branch had removed default testimonial quotes, default timeline milestones, stock hover images on school panels, and replaced the animated SVG crest/preloader with the official emblem.
- Current branch restored the school panel hover visual and added the gold line-sketch preloader intro, homepage counters, homepage timeline, testimonial quote slots and mobile Timeline overflow clip. It also fixed `SplitHeading` so headings reveal on desktop. `CountUp` gained the `plain` option.
- Admission steps animation kept its drawing-line behaviour; copy changed to confirmed process steps (no invented reply times, assessment day or acceptance fee).

### About and leadership pages
Files: `src/app/about/page.tsx`, `src/app/about/leadership/page.tsx`, `src/app/schools/page.tsx`, `src/app/academics/page.tsx`, `src/content/siteContent.ts`.
- About: invented founding story, vision, mission, value list, principal welcome (Mrs. Akinwale) and stock principal photo removed. Current page shows confirmed group identity, address, motto, values, tagline, confirmed history and timeline, administrator card for Dr. (Mrs.) Yetunde Dada (management-provided biography, official photo), proprietor and principal names, and six genuine facility photographs. The shared `ImageReveal` wipe was fixed so the facility photos are no longer clipped. Mission/vision are marked as awaiting management approval.
- Leadership: original displayed four invented leaders with stock portraits and six invented staff. Current shows confirmed leadership: Pastor Dayo Babatunde (Proprietor), Mr Femi Olayemi (Principal), Dr. (Mrs.) Yetunde Dada (School Administrator, official photo with 4:5 crop or initials fallback). The public staff directory is temporarily hidden until the school confirms names and roles; no invented fallback staff and no database records changed.
- Schools: four programmes including Creche changed to three confirmed programmes Nursery, Primary, College; note that Primary School was established in 1980; no stock illustrations used.
- Academics: programmes/subjects copy softened to confirmed/general guide wording; term calendar now pulls events from the database and shows an empty note when none are published instead of invented dates.

### Admissions and application forms
Files: `src/app/admissions/page.tsx`, `src/app/admissions/apply/page.tsx`, `src/app/admissions/apply/layout.tsx`, `src/app/api/apply/route.ts`, `src/components/motion/AdmissionsSteps.tsx`, `src/components/RequirementsTabs.tsx`, `src/content/siteContent.ts`.
- Removed the unconfirmed public fee table (tuition/levies/transport totals, sibling discount claim) and replaced it with contact-the-office guidance and phone/email buttons.
- Applications open from Creche to SSS 1 changed to Nursery, Primary and College (JSS 1 – SSS 3).
- Removed `CRECHE` from form levels and from the `/api/apply` validation enum.
- Removed “within two working days” reply promise; removed invented “first Saturday of the month” assessment day and acceptance fee claims. Consent wording uses Temidire Group of Schools.
- Admission requirements remain a general document guide with a note to confirm with the office.
- Added metadata layout for `/admissions/apply`.

### Gallery and news
Files: `src/app/gallery/page.tsx`, `src/app/news/page.tsx`, `src/app/news/[slug]/page.tsx` (unchanged), `src/content/siteContent.ts`, `src/content/seedContent.ts`, `prisma/seed.ts`.
- Gallery: metadata updated; gallery data now lists six genuine supplied photographs (assembly, school bus, library, computer laboratory, chemistry laboratory, physics laboratory) with accurate captions/albums. Stock images are not shown.
- News: original had four invented fallback posts and default news/events fallbacks on home and news pages. Current news page uses database posts only and shows “No news posts yet” when empty. Events come from the database only; no invented term dates. `seedContent.ts` keeps only the confirmed admissions-open announcement; no events.
- News detail route code unchanged.

### Contact information
Files: `src/content/siteContent.ts`, `src/app/contact/page.tsx`, `src/app/contact/layout.tsx`, `src/components/Footer.tsx`, `src/components/ContactFallback.tsx`, `src/app/about/page.tsx`, `src/app/transport/page.tsx`, `src/app/admissions/page.tsx`, `src/app/global-error.tsx`.
- Old invented address “18 Adegoke Street, Ondo Town”, phone `+234 803 555 0142`, WhatsApp `2348035550142`, email `info@temidirecollege.ng`, hours “Mon–Fri, 7:30am – 4:00pm”, social links and old URLs were replaced by confirmed details:
  - Group: Temidire Group of Schools; college: Temidire International College.
  - Address: No. 6, Ola-Oluwa Street, Indico Junction, Oka, Ondo, Ondo State, Nigeria.
  - Phones: 0806 497 3564 and 0803 369 4235.
  - WhatsApp: +234 802 569 7501.
  - General email: info@temidiregroupofschool.com.ng; admin email: admin@temidiregroupofschool.com.ng.
  - Hours: 7:00 AM–5:00 PM; working days not stated.
  - Official social accounts: none; socials empty.
- Contact page metadata layout added; contact form keeps save-to-inbox behaviour; subjects include Administration enquiry and General enquiry; email delivery is not advertised. Transport pages now show confirmed coverage (Ondo town, extending to Igunsin–Bagbe) instead of invented routes/fares.

### Admin dashboard and authentication
Files changed: `src/app/admin/health/page.tsx`, `src/app/admin/students/page.tsx`, `src/app/admin/users/page.tsx`, `src/app/login/LoginForm.tsx`, `src/app/login/layout.tsx`, `src/lib/health.ts`.
- No authentication, session, role, guard, password hashing, backup or restore logic was changed. `src/lib/auth.ts`, `src/lib/auth-server.ts`, `src/lib/guards.ts`, `src/middleware.ts`, admin actions and backup APIs are unchanged from original.
- Admin changes are limited to: health troubleshooting wording (“Reset the password in Admin → Users” instead of suggesting a reseed; safer schema-missing message telling live databases to back up first); email placeholders in Students/Users changed to the new domain; Login form uses the official emblem and has its own metadata layout.
- `prisma/seed.ts` rewritten (see below); admin backup API unchanged.

### Database and API changes
Files: `prisma/schema.prisma`, `prisma/seed.ts`, `src/app/api/apply/route.ts`, `package.json`, `.env.example`, `src/lib/health.ts`, `src/content/siteContent.ts`, `src/content/seedContent.ts`.
- Schema: comments only changed (removed `CRECHE` from arm/level comment lists). No table, column, relation or migration change.
- `src/app/api/apply/route.ts`: removed `CRECHE` from the allowed level values; all other API routes unchanged.
- `prisma/seed.ts`: original created a super admin with a hard-coded fallback password, demo staff, classrooms, subjects, bus routes, fees, news, events, pupils, parent, scores, attendance, timetable, result sheet and settings via upserts. Current seed creates only the super admin when `SUPER_ADMIN_PASSWORD` is set, never changes an existing account, and writes only the confirmed `current_session` setting. No demo data.
- `package.json`: `vercel-build` changed from `node scripts/prisma-generate.mjs && prisma db push && tsx prisma/seed.ts && next build` to `node scripts/prisma-generate.mjs && next build`. Builds no longer touch the database or seed.
- `.env.example` and site URLs updated to the new brand, domain and admin email.
- `src/content/siteContent.ts`: major content rewrite from placeholder data to confirmed data (school identity, stats, programmes, history, transport coverage, leadership, gallery, admission steps/requirements; empty arrays for unconfirmed fees/routes/news/events/testimonials/alumni/staff).

### Mobile responsiveness and performance
- No layout framework or breakpoint change in the global shell. Mobile behaviours were preserved: hamburger menu with emblem, accordion school panels, responsive grids, mobile preloader and motion-reduction rules.
- Images: larger genuine school photographs and emblem replace small stock images; physics lab and admin photo added; icon/manifest added for installable web app. Gallery thumbnails and lazy loading unchanged.
- Current local checks: desktop 1366×900 and mobile 390×844 showed no broken images, no horizontal page overflow, all headings revealed, and the restored baseline counters showing 512 / 20 / 96% / 46; local pages return 200 (portal redirects to login).
- `npx tsc --noEmit` and `npm run vercel-build` exited 0 earlier in this branch. No production performance measurement was done; no speedup is claimed.

### Other visual or functional changes / docs and assets
- Docs: original had `README.md`, `docs/CONTENT-CORRECTION-SHEET.md`, `docs/DEPLOYMENT.md`, `docs/REAL-CONTENT-CHECKLIST.md`. Added `docs/CONTENT-AUDIT.md`, `docs/DEPLOYMENT-CHECKLIST.md`, `docs/FINAL-CONTENT-UPDATE-REPORT.md`, `docs/HOMEPAGE-RESTORATION-REPORT.md`, `docs/READINESS-REPORT.md`, `docs/VERIFICATION-REPORT.md`, `docs/FINAL-QA-REPORT.md`, this report, and preview screenshots under `docs/screenshots/`.
- Assets: added `public/icons/*`, `public/manifest.webmanifest`, `public/images/school-emblem.png`, `public/images/physics-lab.webp`, `public/images/administrator-yetunde-dada.jpg`, `scripts/make-emblem-icons.py`; replaced five school photos; updated favicon/apple-icon/icon.
- Page metadata layouts added for `/contact`, `/admissions/apply`, `/login`.
- `robots.ts`, `sitemap.ts`, `layout.tsx`, `global-error.tsx` updated with the new brand/domain/contact details.
- Form APIs and security: validation, rate limiting, auth, backup and guards are unchanged except the `CRECHE` removal in apply. `vercel-build` now never runs schema push or seed. Existing production admin account and database records were not touched.

## 3. Original files included in the ZIP

Download: `docs/original-main-files.zip` (also contains this report as `COMPARISON-REPORT.md`).

The ZIP is exported directly from Git commit `6b91bc0` (not retyped). It contains original paths:

- `ORIGINAL-FILES-README.md` — notes on commit, dependencies and how the files work together.
- `COMPARISON-REPORT.md` — this report.
- `src/app/page.tsx` — original homepage.
- `src/app/contact/page.tsx` — original Contact page with the OpenStreetMap location section.
- `src/app/about/page.tsx` — original About page using the timeline.
- `src/app/layout.tsx`, `src/app/template.tsx`, `src/app/globals.css` — app shell, template transition and CSS tokens/animations.
- `src/components/RootClient.tsx` — mounts Preloader, cursor, scroll progress, header, footer, WhatsApp.
- `src/components/motion/Preloader.tsx` — original opening animation (SVG crest stroke-draw).
- `src/components/motion/Crest.tsx` — original SVG crest component (separate from Preloader).
- `src/components/motion/Testimonials.tsx` — original testimonial carousel with invented default quotes.
- `src/components/motion/Timeline.tsx` — original timeline with invented default milestones.
- `src/components/motion/Extras.tsx` — `TiltCard`, `CountUp`, `Marquee`, `Gallery`, `RouteMap`, `LostBook`.
- `src/components/motion/primitives.tsx`, `SmoothReveal.tsx`, `tokens.ts`, `PageTransition.tsx`, `CustomCursor.tsx`, `AdmissionsSteps.tsx`, `Portal.tsx` — shared motion and transitions.
- `src/components/Hero.tsx`, `SchoolSpines.tsx`, `WhyRibbon.tsx`, `Header.tsx`, `Footer.tsx`, `WhatsAppButton.tsx`, `ContactFallback.tsx` — original homepage/branding components.
- `src/content/siteContent.ts` — original content data (contains the old placeholder quotes, stats, timeline, fees, events, news, alumni).
- `package.json` — original dependency list.
- `scripts/crest-from-svg.mjs` — original crest SVG helper.
- `public/images/*` — original image assets referenced by the original homepage (including stock images).

### Dependencies and how the original opening experience works
1. `src/app/layout.tsx` loads `globals.css` and wraps every page in `RootClient`.
2. `RootClient` mounts `<Preloader />` above the page, then `CustomCursor`, `ScrollProgress`, `Header`, the page, `Footer`, `WhatsAppButton`. It also wraps everything in `SmoothScroll` (Lenis), `TransitionProvider` (route transitions) and `ToastProvider`.
3. `Preloader` is a client component. It uses `sessionStorage` key `tmd-preloaded` so it plays once per browser session; it skips in hidden tabs, can be dismissed by click, closes after the last SVG stroke finishes, and has a 4-second ceiling timer and 900ms exit fallback. The overlay shows two navy curtain halves that slide apart on exit. It draws its crest with framer-motion `motion.path` `pathLength` animations, staggered by `STEP` × `delay`; the motto text fades in at the end. It imports only `react` and `framer-motion`; it needs no image or font file. The original sans/serif CSS variables `--font-fraunces` / `--font-jakarta` are not loaded by any `next/font` import in the original repo, so the computed fallback is Georgia/Times for serif and system-ui for sans.
4. `src/app/template.tsx` re-exports `PageTransition`, which animates route changes; `globals.css` defines the navy/gold/ivory colours and keyframes (`rise`, `float`, `drift`, `caret`, `breathe`, `wiggle`).
5. Original `Crest.tsx` is a static SVG component used in Header, Footer, About and Login. It is separate from the Preloader; if Claude integrates the official school logo into the original opening design, the Preloader's inline `STROKES`/SVG should be replaced with the logo while keeping the original timing, curtain wipe, sessionStorage, skip and ceiling safeguards.
6. Original Contact page (`src/app/contact/page.tsx`) is a client component. It uses `Reveal`, `SplitHeading`, framer-motion for the gold dot and success check, `ContactFallback` for errors, and `school` data for contact cards. The map is an external OpenStreetMap iframe, so it needs no local map asset or API key, only internet access.
7. Original homepage (`src/app/page.tsx`) is a server component that reads news/events from Prisma with fallback arrays, and composes `Hero`, `Marquee`, `SchoolSpines`, `WhyRibbon`, `CountUp` stats, `Testimonials`, `Gallery`, and `TransitionLink` CTA.
8. Original testimonials/stats/timeline components are client components driven by data arrays in `src/content/siteContent.ts`. The originals contain invented names and figures; do not publish those. Use genuine approved quotes and confirmed figures only.

## 4. Restrictions observed

- `main` was not modified. The branch was not force-pushed or reset; new changes are a normal commit on top.
- No merge and no deploy were done by the assistant.
- Production database, production admin credentials and backups were not accessed or changed.
- Corrected school information, confirmed contact details, security fixes, seed/build safety and database improvements are preserved.
- No testimonial, statistic or historical fact was invented.
