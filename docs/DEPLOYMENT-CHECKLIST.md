# Final deployment checklist — Temidire Group of Schools

Date: 22 December 2026
Branch: `freebuff/0ae54df81b146de4e1f00243`
Status: **Not ready to deploy yet.** See blockers first.

## A. Blockers before deploy

1. **Administrator photograph is not in the repository.**
   - The uploaded image did not reach the workspace as a file.
   - Add the photo file to `public/images/administrator-yetunde-dada.jpg` on this branch.
   - Then set `photo` for Dr. (Mrs.) Yetunde Dada in `src/content/siteContent.ts`.
   - Check `/about` and `/about/leadership` on desktop and mobile.
2. **Production database was not reviewed.**
   - The workspace has no `DATABASE_URL` and no database backup file.
   - The database owner must run `npm run db:backup -- prod` with the production `DATABASE_URL` and keep the dump safe.
   - Review old demo records in Admin before removing anything. Remove only confirmed demo rows. Do not reset the database.
3. **Production admin login was not tested.**
   - Local login was tested and worked. The production account and password were not available.
4. **Contact form does not send email.**
   - Messages save to Admin → Inbox only. Decide if this is acceptable or add an email provider and test it.
5. **Content still needs management approval or answers.**
   - Second-term date: 4 January 2026 (past) or 4 January 2027?
   - Approval of the administrator biography and any public Facebook link.
   - Exact wording for the 2018 NNPC award and other achievements.
   - Mission and vision statements.
   - Working days (hours are confirmed: 7:00 AM–5:00 PM).
   - Confirmed Google Maps pin for the school.
   - Fees, bus routes/stops/fares, term dates, admission requirements.

## B. Pre-deploy checks

- [ ] Branch and commit are correct. `main` was not changed.
- [ ] `prisma/seed.ts` changes are in the commit. `vercel-build` does not run the seed.
- [ ] Existing production admin account is safe:
  - Deploy does **not** run the seed.
  - A manual `npm run db:seed` only creates an account when the email does not exist. It does not change an existing account.
- [ ] Back up production database and store the dump outside the repo.
- [ ] Review old demo records and remove only confirmed demo rows in Admin (never reset).
- [ ] Confirm host environment variables: `DATABASE_URL`, `AUTH_SECRET`, `SUPER_ADMIN_EMAIL` (optional), `SUPER_ADMIN_PASSWORD` (optional). Add `PAYSTACK_SECRET_KEY` only when payments are ready.
- [ ] Add the administrator photo file and set the path.
- [ ] `npx tsc --noEmit` exits 0.
- [ ] `npm run build` exits 0.
- [ ] Deploy approval from the owner. Do not merge into `main` without approval.

## C. After deploy — smoke test on the live site

- [ ] `GET /api/status` shows `ok: true`, Postgres client, and the expected commit.
- [ ] `/`, `/about`, `/about/leadership`, `/contact`, `/transport`, `/admissions`, `/admissions/apply`, `/schools`, `/gallery`, `/news` return 200.
- [ ] `/about/leadership` shows the administrator photo and all three leaders.
- [ ] `/contact` shows the new address, 7:00 AM–5:00 PM, and the Google Map.
- [ ] WhatsApp button opens `https://wa.me/2348025697501`.
- [ ] Facebook link is absent from the footer.
- [ ] No demo names, Creche, or old testimonials appear.
- [ ] Sign in at `/login` with the existing production admin account.
- [ ] Admin → Inbox and Admin → Applications load.
- [ ] Send one real test message through the contact form and confirm it appears in Admin → Inbox.
- [ ] Submit one test application and confirm it appears in Admin → Applications. Delete the test rows after checking.
- [ ] Check the leadership photo and pages on a phone.

## D. Rollback

- Keep the previous production deployment live until these checks pass.
- Vercel keeps earlier deployments; promote the previous one if a problem appears.
- Do not reset the database for a rollback.
