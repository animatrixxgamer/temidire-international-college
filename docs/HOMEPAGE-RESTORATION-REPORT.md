# Homepage restoration report

Date: 22 December 2026
Branch: `freebuff/0ae54df81b146de4e1f00243` (PR #1)

## Why this report exists

The content correction removed invented quotes, figures and history from the site.
That was necessary. But the homepage also lost several visual and layout sections
that did not need to be removed. This report compares the `main` homepage with the
PR homepage and records what was restored. No merged change, no production deploy
and no production database change was made.

## Comparison: `main` vs PR before this change

| Homepage element on `main` | What the PR had before | Action now |
|---|---|---|
| Animated numbers band (`CountUp` counters) | Whole band hidden because the old figures were invented | Restored with 3 counters that use only confirmed school facts |
| Testimonial carousel (`Testimonials`) | Whole section hidden because the old quotes were invented | Restored as a section with three styled quote cards. Each card is clearly marked as a quote slot with the role and a name/role attribution line. No invented quote or name. The carousel appears automatically when real quotes are added to `testimonials[]`. |
| History timeline | Timeline only existed on `/about` | Added the same `Timeline` component to the homepage with the two confirmed milestones (1980 and 2016). `/about` keeps its timeline. |
| School panels (`SchoolSpines`) | Hover background image layer was removed; panels had only a flat gradient | Restored a layered hover visual: official emblem watermark, dark gradient and a gold top accent line that grows on hover/focus. The invented stock photos are not restored. |
| Intro preloader (`Preloader`) | Simplified to a plain emblem fade | Restored motion with a gold line-sketch crest (`CrestSketch`): drawing crest paths, four gold rings, drifting dashed ring, gold glow, gold dust, wordmark “TEMIDIRE GROUP OF SCHOOLS” and motto. The invented Latin motto is not restored. |
| Hero, marquee, Why Ribbon, news/events layout, gallery strip, closing CTA | Kept | Kept. Copy and confirmed details are unchanged. |
| News and events fallbacks | Empty because old demo posts/dates were invented | Kept empty with clear placeholder notes. No invented news or dates. |
| Split headings (`SplitHeading`) | Heading words stayed hidden on desktop | Fixed. The heading itself now runs the view trigger, so words rise into view on desktop and mobile. |
| Timeline dot position | Second milestone dot overlapped its year on desktop | Fixed. Both dots now sit on the centre line. |

## Confirmed figures used in the numbers band

Only figures supplied by management or the school flyer are shown:

| Counter | Label | Source |
|---|---|---|
| 1980 | Primary School established | Management, December 2026 |
| 2016 | New ownership | Management, December 2026 |
| 3 | Programmes offered | School admission flyer: Nursery, Primary, College |

Student count, teacher count, graduate count, WAEC results and "years of excellence"
are still **not** published. They stay unpublished until the school confirms them.

## Testimonials

- `testimonials[]` in `src/content/siteContent.ts` is still empty.
- The homepage now shows a "Voices from our school" section with three quotation cards.
- Cards are labelled "Quote slot" and "Name and role to be confirmed".
- When the school supplies approved quotes with written permission, add them to
  `testimonials[]` and the cards are replaced by the existing carousel automatically.

## Timeline

- Homepage and `/about` show only the two confirmed milestones:
  - 1980 — Primary School established
  - 2016 — New ownership (bought by Pastor Dayo and Sike Babatunde)
- The invented 2006, 2011, 2016 WAEC, 2021 bus and 2025 science block milestones are
  not restored.

## Local checks

- `npx tsc --noEmit`: exit 0.
- `npm run vercel-build`: exit 0 (no database command runs in the build).
- Desktop 1366×900 and mobile 390×844 homepage screenshots were reviewed:
  no broken images, no horizontal page overflow, all headings reveal.
- Local page checks: `/`, `/about`, `/about/leadership`, `/academics`, `/admissions`,
  `/admissions/apply`, `/alumni`, `/contact`, `/gallery`, `/news`, `/schools`,
  `/student-life`, `/transport` return 200. `/portal` redirects to login as expected.
- Production was not touched. No merge or deploy was done.
