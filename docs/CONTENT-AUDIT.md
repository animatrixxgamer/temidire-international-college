# Content audit — Temidire Group of Schools website

Audit date: December 2026. This file lists what the previous site claimed, what was
confirmed by the school, and what the school still needs to supply.

## 1. Confirmed school information (now published)

| Item | Value | Source |
|---|---|---|
| Group name | Temidire Group of Schools | School flyer / user |
| College name | Temidire International College | Existing site + school photos |
| Motto | Let Your Light Shine | Emblem and flyer |
| Values | Discipline · Hardwork · Excellence | School flyer |
| Tagline | Nurturing Future Leaders with Academic & Moral Excellence | School flyer |
| Address | No. 6, Ola-Oluwa Street, Indico Junction, Oka, Ondo, Ondo State, Nigeria | Management (Mr Vota), Dec 2026 |
| Phones | 0806 497 3564 · 0803 369 4235 | School flyer |
| WhatsApp | +234 802 569 7501 | Management, Dec 2026 |
| Working hours | 7:00 AM–5:00 PM (days not confirmed) | Management, Dec 2026 |
| History | Primary School established in 1980; bought by Pastor Dayo and Sike Babatunde in 2016 | Management, Dec 2026 |
| Proprietor | Pastor Dayo Babatunde | Management, Dec 2026 |
| Principal | Mr Femi Olayemi | Management, Dec 2026 |
| Transport coverage | Buses run throughout Ondo town, extending to Igunsin–Bagbe | Management, Dec 2026 |
| Social media | No official school accounts | Management, Dec 2026 |
| General email | info@temidiregroupofschool.com.ng | School |
| Admin email | admin@temidiregroupofschool.com.ng | School |
| Session | 2026/2027 (admission in progress) | School flyer |
| Programmes | Nursery, Primary, College (JSS 1 – SSS 3) | School flyer |
| School Administrator | Dr. (Mrs.) Yetunde Dada (biography supplied by management, subject to her approval) | Management, Dec 2026 |
| Photographs | Chemistry lab, Physics lab, Computer lab, Library, Assembly, School buses | School |

## 2. Published before but NOT genuine — removed or replaced

- **School name / brand:** "Temidire International College" used as the whole-school name and `info@temidirecollege.ng`.
- **Address:** "18 Adegoke Street, Ondo Town" (invented).
- **Phone / WhatsApp:** +234 803 555 0142 / 2348035550142 (invented).
- **Office hours:** "Mon–Fri, 7:30am – 4:00pm" (unconfirmed).
- **Social links:** invented Facebook, Instagram, X and YouTube handles (removed).
- **Motto:** "Knowledge with character" and Latin "Scientia et Virtus" (replaced with "Let Your Light Shine").
- **Founding year and history timeline:** 2006 founding, 2011, 2016, 2021, 2025 milestones (removed).
- **Principal and leadership:** Mrs. Olufunmilayo Akinwale, Mr. Adebayo Fasanya, Mrs. Bukola Oyelade, Mr. Segun Adewale and welcome message (removed).
- **Staff list:** Mrs. Titilayo Bamidele, Mr. Kayode Ogunleye, Mrs. Folake Ajayi, Mr. Tunde Ogundele, Mrs. Ronke Adegoke, Miss Damilola Ojo (removed).
- **Statistics:** 512 students, 20 years, 96% WAEC credit passes, 46 teachers, average class size 18 (removed).
- **Fees:** all tuition, levies and transport amounts (removed from public pages).
- **Bus routes:** four routes, stops, pickup times and term fees (removed from public pages).
- **Admissions:** fixed assessment day "first Saturday of the month", reply times, acceptance fee (removed).
- **News:** four invented posts — zonal quiz win, new science laboratory, inter-house sports results, admissions post details (removed).
- **Events:** five invented term dates (removed).
- **Testimonials:** three invented quotes (removed).
- **Alumni:** four invented alumni and alumni statistics (removed).
- **Accreditations:** "Ondo State MoE approved", "WAEC centre", "NECO centre" badges (removed).
- **Stock images:** principal and teacher portraits, playground, classroom, sports day, graduation, school-creche/nursery/primary/secondary illustrations (no longer displayed).
- **Creche:** not on the school flyer, so removed from programmes and the online form.

## 3. Information the school must still supply

1. Official mission and vision statements.
2. Proprietor/principal photographs and biographies (if approved).
3. Staff names, positions, biographies and approved photographs (editable in `/admin/staff`).
4. Administrator's approval to publish her biography and Facebook link, and her official photograph as a file.
5. Working days (hours are confirmed: 7:00 AM–5:00 PM).
6. Approval and exact wording for the 2018 NNPC award and other achievements.
7. Confirmation of the second-term start date (supplied as 4 January 2026, which has passed; possibly 4 January 2027).
8. Current fee schedule per class and term, plus payment account details.
9. School bus routes, stops, pickup times and fees.
10. Term dates and school calendar.
11. Admission requirements per level and any assessment process dates.
12. Confirmed subjects offered per class and departments.
13. Statistics the school approves for publication.
14. Parent, alumni and staff testimonials with written permission.
15. Alumni profiles and register content.
16. Confirmed map pin for the school entrance (the contact map is centred on Ondo Town until management confirms it).
17. News posts and announcements (editable in `/admin/news`).
18. Any official accreditation or examination centre status.

## 4. Database notes

The live database may still contain demo records created by the old seed: demo news posts,
events, staff profiles for invented people, bus routes, fee structures, demo pupils, a demo parent,
scores, attendance, timetable, result sheet and a Creche classroom and subject. Back up first
(`npm run db:backup -- prod`), review each table in Admin, and delete only the confirmed demo rows.
Do not reset the database.

The current `prisma/seed.ts` creates only the super admin account (when `SUPER_ADMIN_PASSWORD` is set)
and the confirmed session setting. `vercel-build` no longer runs the seed.

## 5. Payments and email

- **Paystack:** the integration is complete on the server: hosted checkout initialisation,
  webhook signature check and idempotent settlement, plus a server-side verify endpoint when
  parents return. It stays off until `PAYSTACK_SECRET_KEY` is set on the deployment. No fee
  amounts or bank details are shown publicly.
- **Email:** enquiry forms save to the admin inbox. The typed message is also offered as a
  pre-filled email — general enquiries to info@, administration enquiries to admin@.
  Mailboxes are not configured in code and no passwords are stored.
