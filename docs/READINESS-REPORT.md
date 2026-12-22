# Deployment readiness report

Date: 22 December 2026
Branch: `freebuff/0ae54df81b146de4e1f00243`
Branch head: see PR #1 (this report is updated in the latest commit)
Repository: `animatrixxgamer/temidire-international-college`

Status: **PR #1 is ready for owner review. Not merged and not deployed to production.**

## Homepage restoration — 22 December 2026

- The homepage design was compared with `main`. The numbers band and the testimonial section had been hidden, the history timeline was only on `/about`, the school panels had lost their hover image layer, and the preloader was simplified.
- Restored on the homepage: counters with three confirmed facts (1980 Primary School established, 2016 new ownership, 3 programmes); a testimonial section with three clearly marked quote slots (no invented quote or name); the confirmed 1980/2016 history timeline; layered hover visuals on the school panels; and a gold line-sketch preloader intro with rings, glow, gold dust, wordmark and motto.
- Fixed two existing display bugs: split headings stayed hidden on desktop, and the second timeline dot overlapped its year.
- Full details and screenshots are in `docs/HOMEPAGE-RESTORATION-REPORT.md` and `docs/screenshots/`.
- `npx tsc --noEmit` and `npm run vercel-build` exited 0. Local desktop 1366×900 and mobile 390×844 checks passed: no broken images, no horizontal page overflow, all headings visible, counters show 1980 / 2016 / 3.
- No merge, deploy, production database change or credential change was made.

## Final audit — 22 December 2026

- PR #1 is open, not draft, with 10 commits on base `main` at `6b91bc0`; the branch head before this audit's documentation commit was `d893240`. The full branch was reviewed again; no security defect or unintended change was found in the 66 changed files.
- Vercel built the latest PR commit `d893240` as a **preview** deployment (`dpl_2MyyrCxSi6rxQJPqmAgdSxbKLtJ2`) with state **READY**. Its build log shows commit `d893240`, then `npm run vercel-build` running `node scripts/prisma-generate.mjs && next build`, and Prisma client generation. No `prisma db push`, migration, or seed appears in the build command or log. Vercel builds each pushed PR commit; merging to `main` uses the same `vercel-build` command.
- Newsletter API was tested against the local SQLite database: `Audit.Subscriber@Example.COM` returned 200 and stored `audit.subscriber@example.com`; sending the same address again returned 200 and did not create a duplicate; an invalid email returned 400. The stored row has an `id` and `createdAt`. The footer says “Join the school's contact list for future updates. No spam.” That matches the behaviour: the address is stored, and no newsletter email is sent. Saved addresses are included in the JSON backup (table `newsletterSubscriber`). There is no newsletter admin list screen yet.
- Backup download was tested locally with the test owner login: `GET /api/admin/backup` returned 200, `Content-Type: application/json`, `Content-Disposition: attachment; filename="temidire-backup-....json"`, `Cache-Control: no-store`, format `temidire-backup` version 1, all 29 tables. The file contains password hashes, so it must stay private. A logged-out request returned 403. The local `npm run db:backup` script also created a timestamped copy. Production backup was not accessed.
- Existing admin preservation was tested locally: running the seed with a different `SUPER_ADMIN_PASSWORD` left the existing account's password hash, role, name and active state byte-for-byte identical. Running the seed without a password exited 0 and created no account. Only one user and one setting exist; no demo students, news, classrooms, subjects or fees were created. Deploys run neither the seed nor schema push, so the existing production admin account is unchanged by deployment.
- Documentation was corrected: `docs/DEPLOYMENT.md` and `README.md` no longer say `db:setup:prod` is safe to re-run or that the seed upserts. They now say to use `db:setup:prod` only on a new empty database, to back up first, and how to download a backup safely. `docs/VERIFICATION-REPORT.md` is marked as a historical pre-fix report. Admin health messages no longer suggest reseeding to reset a password, and the schema-missing message now warns live databases to take a backup first.

## Final review pass — 22 December 2026

### Fixes made in this pass
- Added page metadata layouts for `/contact`, `/admissions/apply` and `/login`. These pages now have their own browser titles and descriptions instead of the site default.
- Changed the footer newsletter text from "One short email at the start of each term" to "Join the school's contact list for future updates." No newsletter email is sent, so the site no longer promises one.
- Confirmed `vercel-build` is `node scripts/prisma-generate.mjs && next build`. It has no database command.

### Passed in local testing (temporary SQLite test database)
- `npx tsc --noEmit`: exit 0.
- `npm run vercel-build` with `DATABASE_URL` removed: exit 0. This proves the deploy build needs no database and runs no schema command.
- Public pages `/`, `/schools`, `/admissions`, `/admissions/apply`, `/academics`, `/news`, `/gallery`, `/about`, `/about/leadership`, `/student-life`, `/transport`, `/alumni`, `/contact`, `/login`: all return 200 on desktop 1366×900 and mobile 390×843 with no broken images and no horizontal overflow.
- Contact form in the browser: saved and showed "Message sent".
- Contact API: valid 200, invalid 400.
- Application API: valid 200 with reference, `CRECHE` 400.
- Newsletter API: valid 200, invalid email 400.
- Local admin login: session created; wrong password returns 401 with a generic message.
- All 20 admin pages return 200 after login: overview, applications, students, attendance, scores, reports, timetable, assignments, fees, news, events, gallery, announcements, inbox, staff, users, settings, audit log, backups and system health.
- Contact message appeared in Admin → Inbox.
- Backup API returned 200 with backup format `temidire-backup`, version 1, 29 tables, 1 user and 1 contact message.
- Logged-out `/admin` returns 307 to `/login?next=/admin`; logged-out `/api/admin/backup` returns 403.
- Admin overview fits a 390px mobile screen with no horizontal overflow.
- No server errors in the dev log during the tests.

### Preview access
- The latest working tree is running as the chat's preview server on port 3001. Open it in the Freebuff Browser panel (cloud preview controls). It uses a local test database, not production.
- Vercel branch previews stay protected by Vercel Authentication. They were not made public, so production security is unchanged. The owner can open them from the Vercel dashboard while signed in.

### Test data note
- The preview uses a temporary local SQLite database at `prisma/dev.db` (git-ignored) with one test admin and the test form rows. Delete this file after review. Production was never contacted.

## 1. Branch and commits

- Remote `main`: `6b91bc0` (unchanged).
- Feature branch tip: pushed to origin (see PR #1).
- Branch is ahead of `main` and 0 behind.
- Commits included:
  - `5347e52` Update school identity, content and branding to Temidire Group of Schools
  - `03dee1e` Add Facebook link, Google Maps directions and verification report
  - `d85898b` Apply verified school details and remove demo seed data
  - `28df2e6` Keep existing admin account untouched on seed and add deploy checklist
  - `d073218` Add the administrator official photograph
  - `3c9e9d5` Add deployment readiness report and finalize checklist
  - Latest commits: remove `prisma db push` from `vercel-build`; add metadata layouts and newsletter wording fix
- Working tree is clean.

## 2. Vercel configuration

- Project: `temidire-international-college` (team `animatrixx-gamer`).
- No `vercel.json` in the repository; Vercel uses the package script `vercel-build`.
- `vercel-build` was changed to `node scripts/prisma-generate.mjs && next build`. It no longer runs `prisma db push` or the seed. Deploys now only build code and never write the database.
- Vercel deployments from the branch:
  - `d073218`: READY (preview, not production)
  - `28df2e6`: READY (preview)
  - `d85898b`: READY (preview)
  - Older `03dee1e` and `5347e52`: failed during `vercel-build` with a Prisma error, before the seed was removed from the build.
- Production site still runs old build `6b91bc0`; `/api/status` shows `ok: true`, Postgres scheme.
- Preview URLs are protected by Vercel Authentication, so the pages could not be opened without a Vercel login. The READY state confirms the Vercel build completed. Those preview builds ran the old `vercel-build` that still had `prisma db push`; new builds will not.

### Environment variables seen in Vercel (names only; values not read)

- Present for production and preview: `AUTH_SECRET`, `SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_PASSWORD`.
- Present for production, preview and development (from the Neon integration): `DATABASE_URL` and other `POSTGRES_*`/`NEON_*` connection values.
- `PAYSTACK_SECRET_KEY` was not seen. Online fee payments stay off until it is added.
- Values are secret/encrypted in Vercel and were not decrypted or printed.

### Production schema safety (confirmed by owner)

- The project has **no Prisma migration history**: there is no `prisma/migrations` folder. It has used `prisma db push` instead.
- `prisma db push` makes the live database match `schema.prisma`. It can add or remove tables, columns, indexes and constraints. If a destructive change is needed it warns and needs `--accept-data-loss`, but non-interactive builds are still the wrong place for schema changes.
- The Vercel build log for deployment `d073218` (22 December 2026) showed `prisma db push` connected to Neon database `neondb`, schema `public`, and printed: "The database is already in sync with the Prisma schema." So there was no schema drift at that time. The schema is also unchanged from `main` except comments. This is build-log evidence, not a fresh direct database inspection.
- Even though no drift was found, `prisma db push` was removed from `vercel-build` so future deploys cannot modify the database. Schema changes, if ever needed, must be applied by hand after a backup and review, never during a build.
- The Admin → Backups page exists on the current production build (`main`): `/admin/backup` redirects to login, and `/api/admin/backup` returns 403 without an owner session. So the owner can use it after signing in.

## 3. Production database and backup

- Provider: **Neon Postgres** (connected through the Vercel Neon integration; `DATABASE_URL` scheme is `postgresql`).
- The workspace has no production `DATABASE_URL` value and no backup file, so the production rows were not inspected.
- Safest backup options, in order:
  1. **Admin backup page:** sign in as the owner (SUPER_ADMIN) on the live site, open Admin → Backups, and download the JSON backup. It exports all tables. Keep the file private because it contains password hashes.
  2. **Neon dashboard:** open the Neon project, use its backup/restore or branch history, and create a branch or export before any cleanup. Do not delete or reset anything.
  3. **Command line dump:** run `npm run db:backup -- prod` with a production `DATABASE_URL` and `pg_dump` installed. This writes a `.dump` file outside git.
- After the backup: review old demo records in Admin (pupils, parent, news, staff, Creche rows). Remove only confirmed demo rows. Never reset the database.

## 4. Existing admin account and school records

- Deployment no longer runs the seed.
- `prisma/seed.ts` now creates the super admin only when no account with that email exists. It never changes an existing account's password, role, name or active state. Local test confirmed the hash stayed the same after a second seed run with a different password.
- `prisma/schema.prisma` diff against `main` is comments only. No table, column or relation changes.
- Deployment no longer runs `prisma db push`, so a deploy cannot add, drop or alter tables, columns or rows.
- The seed no longer creates demo pupils, parents, scores, attendance, timetable, results, Creche rows, staff, routes, fees, news, events or term dates.
- Production admin login was **not** confirmed because the production password is not available here. The owner should sign in once before and after deploy.

## 5. Contact and admission forms

- Local end-to-end test on a temporary SQLite database:
  - Contact form saved one row and returned 200; invalid input returned 400.
  - Admission form saved one application and returned 200; `CRECHE` returned 400.
  - Local admin login returned 200.
- Email delivery is not implemented and is not advertised. By owner decision, email setup is removed from the deployment blockers. Contact messages appear in Admin → Inbox.
- Production form saves were not tested against the production database.

## 6. Remaining blockers before production deploy

1. **Production database backup and demo record review** — must be done by the owner (no credentials here).
2. **Production admin login confirmation** — owner should sign in on the live site.

Not deployment blockers, but still open content items:
- Second-term date (4 January 2026 or 2027)
- Approval of the administrator biography and public Facebook link
- 2018 NNPC award wording
- Mission and vision statements
- Working days
- Confirmed Google Maps pin
- Fees, bus routes, term dates, admission requirements

## 7. Deployment steps after approval

1. Owner signs in on the current live site and confirms the existing admin account works.
2. Owner opens Admin → Backups and downloads the JSON backup. Keep it private. Review old demo rows and remove only confirmed demo rows later. Do not reset the database.
3. Owner approves and merges PR #1 into `main`.
4. Deploy to production.
5. Run the post-deploy checks in `docs/DEPLOYMENT-CHECKLIST.md`: `/api/status` shows the new commit, all pages load 200, photo displays, WhatsApp number opens `2348025697501`, no demo content, admin login works, one test contact message and one test application appear in Admin (delete test rows after checking).

Nothing else is required from code before merge. The backup and login check need the owner's production access.
