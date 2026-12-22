# Pre-deployment verification report

> Historical report: this is the initial pre-fix review. Later commits resolved the seed and deploy findings. See `docs/READINESS-REPORT.md` and `docs/DEPLOYMENT-CHECKLIST.md` for the current state.

Date: 21 December 2026
Branch: `freebuff/0ae54df81b146de4e1f00243`
Base commit: `5347e52` (pushed). This report's changes are in the commit after it.
Live site checked read-only: `https://temidire-international-college.vercel.app`
No deploy, merge into `main`, database reset, record deletion or production overwrite was done.

## 1. GitHub repository and branch

- Remote: `https://github.com/animatrixxgamer/temidire-international-college.git` (matches the requested repository).
- `git ls-remote` confirmed `origin/freebuff/0ae54df81b146de4e1f00243` at `5347e52` before this turn's commit.
- `origin/main` is at `6b91bc0` (old branding). Nothing was pushed to `main`.
- `git status` was clean before this turn's edits.

## 2. Git changes in commit `5347e52`

Modified (25): `.env.example`, `prisma/seed.ts`, 6 photographs in `public/images/`, 11 page files under `src/app/`, `src/app/login/LoginForm.tsx`, `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/global-error.tsx`, `Footer.tsx`, `Header.tsx`, `Hero.tsx`, `SchoolSpines.tsx`, `WhatsAppButton.tsx`, `ContactFallback.tsx`, `AdmissionsSteps.tsx`, `Crest.tsx`, `Preloader.tsx`, `seedContent.ts`, `siteContent.ts`.

Added (10): `docs/CONTENT-AUDIT.md`, 4 files in `public/icons/`, `public/images/school-emblem.png`, `public/images/physics-lab.webp`, `public/manifest.webmanifest`, `scripts/make-emblem-icons.py`, `src/app/apple-icon.png`, `src/app/icon.png`.

Deleted: none.

Changes in this turn: `src/content/siteContent.ts`, `src/components/Footer.tsx`, `src/app/contact/page.tsx`, `src/app/api/apply/route.ts`, `docs/VERIFICATION-REPORT.md`.

## 3. Production database and live site

- The workspace has no `DATABASE_URL` or other production secrets, so the database rows could not be read directly.
- The live `/api/status` answered `ok: true`, `prismaClient: "postgresql"`, build commit `6b91bc0`.
- The live site still runs the old build. Its public pages show old demo content: Creche, "Mrs. Olufunmilayo", "Mrs. Bukola", old testimonials, old "Temidire International College" titles.
- Conclusion: the live database may still hold old demo records. Do **not** reset it. Back it up first (`npm run db:backup` with the production `DATABASE_URL`), then review each table in Admin before any cleanup.
- `prisma/seed.ts` still creates demo pupils, a demo parent ("Mrs. Chioma Nwosu"), demo scores, attendance, timetable, a result sheet, a Creche classroom and a Creche subject. `vercel-build` runs the seed on every deploy. Remove or disable the demo seed data before deploying, or the demo records will be recreated.

## 4. Consistency across public pages

Verified on the local production build (`next start`, port 3001): `/`, `/about`, `/about/leadership`, `/contact`, `/schools`, `/admissions`, `/academics`, `/transport`, `/alumni`, `/student-life`, `/news`, `/gallery`, `/admissions/apply`, `/login` all return 200. `/not-a-page` returns 404.

- All page titles use "Temidire Group of Schools".
- "Temidire International College" appears only for the college unit.
- "Creche" no longer appears on any public page. The application API still accepted `CRECHE`; this was fixed to accept only `NURSERY`, `PRIMARY` and `SECONDARY`.
- Both phones (`0806 497 3564`, `0803 369 4235`) and both emails (`info@`, `admin@temidiregroupofschool.com.ng`) appear in the footer and contact page.
- Dr. (Mrs.) Yetunde Dada is listed only as School Administrator.

## 5. School photographs

All six are present, served as `image/webp`, and load on desktop and mobile with no horizontal overflow:

| File | Size | Bytes |
| --- | --- | --- |
| `assembly.webp` | 1280×720 | 167,262 |
| `school-bus.webp` | 1280×720 | 133,442 |
| `library.webp` | 1152×863 | 113,186 |
| `computer-lab.webp` | 1152×864 | 98,134 |
| `science-lab.webp` | 1152×864 | 106,068 |
| `physics-lab.webp` | 1152×864 | 105,572 |

Checked in a browser at 1366×900 and 390×844: 6/6 load on `/gallery` and `/about`, no broken images, no horizontal overflow. They are the genuine photos supplied earlier. Old unused stock images remain in `public/images/` but are not displayed by any page.

## 6. Contact and admissions forms

- Contact form (`POST /api/contact`) validates input, then saves a `ContactMessage` row. It does **not** send email. Staff see messages in Admin → Inbox.
- Application form (`POST /api/apply`) validates input, then creates an `AdmissionApplication` row with a reference.
- Without a database, both routes cannot save. When saving fails, the UI shows the fallback that opens a pre-filled email to the correct school mailbox, plus phone, WhatsApp and address.
- Tested without sending real messages or creating fake applications: empty payloads return 400; `CRECHE` returns 400; bad phone returns 400; no database record was created.
- Both forms were not tested end-to-end against the production database.

## 7. Email configuration

- No email provider is configured in the code (`RESEND`, SMTP and mailer settings are absent from source and `.env.example`).
- No passwords or secrets were read or exposed.
- Consequence: website enquiries do not arrive in an email inbox. They stay in Admin → Inbox until staff check them. If email delivery is required, add a mail provider and verify it on the deployment.

## 8. Admin CMS and authentication

- Code checks: `/admin` and `/portal` redirect (307) to `/login?next=...` without a session.
- Middleware verifies the signed session cookie on `/admin`, `/portal` and `/account`. Page guards re-check the user in the database on every request; password changes bump `sessionVersion` and revoke old sessions.
- Login uses bcrypt, rate limits and generic errors. Admin pages/staff forms are unchanged except text.
- Live sign-in, admin pages and CMS actions were **not** tested because the workspace has no production database or credentials.

## 9. Paystack

- `paystackEnabled()` returns true only when `PAYSTACK_SECRET_KEY` is set. No key is set in the workspace.
- Tested locally: `POST /api/paystack/initialize` returns 401 without a session; `POST /api/paystack/webhook` returns 503 "Not configured" without a key. Webhook signature is checked with HMAC SHA-512.
- Payments remain off until the key is configured and tested with a test key.

## 10. Facebook profile and Google Maps

### Facebook

- Supplied link: `https://www.facebook.com/share/1KwyxtmGWM/`.
- It resolved to `https://www.facebook.com/dada.yetunde.9406` with page title "Dada Yetunde".
- Facebook shows a login wall and "See more from Dada Yetunde". No public photos, biography, school history or posts could be read without signing in. No login bypass was attempted.
- Added the profile link to the footer as "School Administrator on Facebook". No Facebook photos or biography were added. The leadership photo placeholder stays until the school supplies an approved photo and verified biography.

### Google Maps

Supplied link resolutions:

| Supplied as | Link | Resolved to |
| --- | --- | --- |
| "Main school location" | `https://maps.app.goo.gl/CPwqAihvy9khB5NV9` | Independence Grammar School, Ondo (Ita-mope), place ID `0x10388912120e8363:0x5d32091b17b09806` — **not the school** |
| "Independence Grammar School" | `https://maps.app.goo.gl/61A9sxd9u2r91oRH9` | Unnamed dropped pin at 7.0603914, 4.8408803 |
| "Junction / Temidire signboard" | `https://maps.app.goo.gl/VeYCZR7XckHp4Wat8` | "Ondo 351106" at 7.0605143, 4.8434629 (about 30 m from Independence Grammar School) |

- The first link is Independence Grammar School, so it is **not** used as the school destination.
- The unnamed pin is the only supplied point that is neither the grammar school nor the junction. It is used for the map embed and the "Get Directions" button, pending school confirmation.
- Contact page now has: Google Map embed on that pin, "Get Directions" button, and two landmark links (Independence Grammar School, junction with Temidire signboard).
- The other public Google Maps result found in search ("Temidire International College, Ondo", coordinates 6.9148682, 5.1478144) is far from the confirmed address and was not used.

## 11. Remaining deployment risks

1. Live site and production database still hold old demo content. Clean only after backup and review; do not reset.
2. `vercel-build` runs `prisma/seed.ts`, which still creates demo data (pupils, parent, Creche, scores, news). Disable that before deploy.
3. No email delivery for contact form; enquiries only appear in Admin → Inbox.
4. School pin on Google Maps is an unnamed pin and is not confirmed as Temidire. Ask the school to confirm or create a named Google Business Profile listing for Temidire Group of Schools / Temidire International College.
5. Administrator photo and verified biography are missing.
6. Original emblem file still needs school verification.
7. Deployment will re-run `prisma db push`; review the schema diff before deploying.
8. WhatsApp number uses `0806 497 3564`; confirm it is the WhatsApp line.
9. Admin login and CMS were not tested against the production database.

## Build results

- `npx tsc --noEmit`: exit 0.
- `npm run build`: exit 0.
