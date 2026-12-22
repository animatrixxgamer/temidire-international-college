# Final deployment checklist — Temidire Group of Schools

Date: 22 December 2026
Branch: `freebuff/0ae54df81b146de4e1f00243`
Status: **Prepared for owner approval. Not merged and not deployed.** See blockers first.

Note: Contact-form email delivery is **not a blocker**. By owner decision it is set aside. Messages save to Admin → Inbox and the site does not advertise email delivery.

## A. Blockers before deploy

1. **Production database backup and review are pending.**
   - Database provider: Neon Postgres (Vercel Neon integration).
   - The workspace has no production `DATABASE_URL` and no backup file.
   - Owner: download a backup from Admin → Backups on the live site, or create a Neon backup/branch, and keep it safe.
   - Review old demo records in Admin before removing anything. Remove only confirmed demo rows. Do not reset the database.
2. **Production admin login was not tested.**
   - Local login was tested and worked. The production account and password were not available here. Owner should sign in on the live site once.

Not deployment blockers, but still open content items:
- Second-term date: 4 January 2026 (past) or 4 January 2027?
- Approval of the administrator biography and any public Facebook link.
- Exact wording for the 2018 NNPC award and other achievements.
- Mission and vision statements.
- Working days (hours are confirmed: 7:00 AM–5:00 PM).
- Confirmed Google Maps pin for the school.
- Fees, bus routes/stops/fares, term dates, admission requirements.

## B. Pre-deploy checks

- [x] Branch and commit are correct. `main` was not changed.
- [x] `prisma/seed.ts` changes are in the commit. `vercel-build` does not run the seed.
- [x] `vercel-build` no longer runs `prisma db push`. Deploy only generates the Prisma client and builds.
- [x] Schema diff against `main` is comments only; no data-affecting table changes.
- [x] Existing production admin account is safe:
  - Deploy does **not** run the seed.
  - A manual `npm run db:seed` only creates an account when the email does not exist. It does not change an existing account.
- [x] Vercel project confirmed, environment variable names confirmed (values not read).
- [x] Vercel branch previews for `d073218`, `28df2e6`, `d85898b` and the latest `d893240` are READY.
- [x] Latest Vercel build log (`d893240`) confirms commit `d893240` and `vercel-build` = `node scripts/prisma-generate.mjs && next build`; no `prisma db push`, migration or seed ran.
- [x] Administrator photo added (`public/images/administrator-yetunde-dada.jpg`) and set in `src/content/siteContent.ts`; checked on desktop and mobile.
- [x] `npx tsc --noEmit` exits 0.
- [x] `npm run build` and `npm run vercel-build` (with no `DATABASE_URL`) exit 0.
- [x] Public pages, forms, login, all 20 admin pages, backup endpoint, auth redirects and mobile layouts tested locally.
- [x] Page titles added for `/contact`, `/admissions/apply` and `/login`; newsletter copy no longer promises email.
- [x] Newsletter API tested locally: mixed-case email stored lowercase; duplicate signup did not duplicate; invalid email returned 400; row confirmed in SQLite; table included in JSON backup.
- [x] Backup download tested locally with the test owner login: 200, attachment JSON filename, `Cache-Control: no-store`, all 29 tables; logged-out request returned 403. Production backup not accessed.
- [x] Seed tested locally with a different password: existing admin hash/role/name/active unchanged; no-password run exited 0 and created nothing; no demo rows created.
- [x] Final audit corrected outdated backup/troubleshooting text in `docs/DEPLOYMENT.md`, `README.md`, `docs/FINAL-CONTENT-UPDATE-REPORT.md` and admin health messages.
- [ ] Owner signs in on the live site and confirms the existing admin account works.
- [ ] Owner downloads a backup from Admin → Backups on the live site (or Neon backup) and stores it outside the repo.
- [ ] Deploy approval from the owner. Do not merge into `main` without approval.

## C. After deploy — smoke test on the live site

- [ ] `GET /api/status` shows `ok: true`, Postgres client, and the merge/deploy commit.
- [ ] `/`, `/about`, `/about/leadership`, `/contact`, `/transport`, `/admissions`, `/admissions/apply`, `/schools`, `/gallery`, `/news` return 200.
- [ ] `/about/leadership` shows the administrator photo and all three leaders.
- [ ] `/contact` shows the confirmed address, 7:00 AM–5:00 PM, and the OpenStreetMap map centred on Ondo Town (no unverified entrance pin).
- [ ] WhatsApp button opens `https://wa.me/2348025697501`.
- [ ] Facebook link is absent from the footer.
- [ ] No demo names, Creche, or old testimonials appear.
- [ ] Sign in at `/login` with the existing production admin account.
- [ ] Admin → Inbox and Admin → Applications load.
- [ ] Send one real test message through the contact form and confirm it appears in Admin → Inbox.
- [ ] Submit one test application and confirm it appears in Admin → Applications. Delete the test rows after checking.
- [ ] Footer newsletter signup shows “You're on the list. Thank you.” No email is sent; the address is saved in the database and included in the next backup.
- [ ] Check the leadership photo and pages on a phone.

## D. Rollback

- Keep the previous production deployment live until these checks pass.
- Vercel keeps earlier deployments; promote the previous one if a problem appears.
- Do not reset the database for a rollback.
