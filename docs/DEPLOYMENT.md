# 🚀 Deployment guide — free, in about 15 minutes

The site deploys as **Next.js on Vercel** with a **Neon Postgres** database. Total cost: ₦0.

## 1. Create the database (Neon)

1. Sign up at **neon.tech** (free — no card needed).
2. Create a project called `temidire`.
3. Copy the **connection string** — it looks like:
   `postgresql://user:pass@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require`

## 2. Push the code to GitHub

```bash
cd temidire
git init
git add .
git commit -m "Temidire International College — Phase 1"
```
Create an empty repo on github.com named `temidire` (private recommended), then:
```bash
git remote add origin https://github.com/<your-username>/temidire.git
git push -u origin main
```

## 3. Deploy on Vercel

1. Sign up at **vercel.com** with GitHub.
2. **Add New → Project → Import** the `temidire` repo.
3. Framework preset auto-detects Next.js. Before clicking Deploy, open **Environment Variables** and add:

| Name | Value |
|---|---|
| `DATABASE_URL` | your Neon connection string (step 1) |
| `AUTH_SECRET` | output of `openssl rand -base64 32` |
| `SUPER_ADMIN_EMAIL` | your admin email |
| `SUPER_ADMIN_PASSWORD` | a strong launch password |
| `PAYSTACK_SECRET_KEY` | optional — your Paystack secret key (see step 6) |
| `NEXT_PUBLIC_APP_URL` | optional — `https://your-domain`, no trailing slash |

4. **Deploy.** You get a live URL like `temidire.vercel.app`.

## 4. Create the tables and the first login

`prisma/schema.prisma` is the **Postgres** schema, so the deploy on Vercel already builds the right database client — there is nothing to edit. Local development uses SQLite without touching that file: `npm run dev` writes `prisma/schema.sqlite.prisma` from it (changing only the provider) and generates the client from that. The generated file is gitignored, so the models can never drift apart.

Now create the tables and the owner login on the hosted database, from your machine in the project folder:

```bash
DATABASE_URL="postgresql://user:pass@ep-xxx-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require" npm run db:setup:prod
```

That one command generates the Postgres client, pushes the schema to Neon (creating every table and column, including `User.sessionVersion` and `Payment.checkoutUrl`) and runs the seed, which creates your `SUPER_ADMIN_EMAIL` account and the demo content. Re-running it is safe: the seed upserts.

Two details that save an hour:

- Use the **pooled** Neon host — it has `-pooler` in it. Serverless functions open a connection per instance, and the pooled endpoint keeps Neon from refusing them. Keep `?sslmode=require`.
- Passing `DATABASE_URL` in front of the command wins over `.env`, so your local SQLite file is untouched. Afterwards run `npm run db:local` to put the SQLite client back for local work (or just `npm run dev`, which does it for you).

If you would rather keep the URL in `.env` while you run this, that works too — but put it back to `file:./dev.db` before local development.

## 5. Custom domain (optional, later)

- Buy `temidirecollege.ng` or `.com.ng` (~₦3,500–6,000/yr at WhoGoHost/Qservers).
- In Vercel: **Project → Settings → Domains → Add**, then point the domain's A/CNAME records as instructed.
- SSL is automatic.

## 6. Online fee payments (Paystack)

Parents can pay school fees from the portal with a card, bank transfer or USSD. Everything still works without this: if no key is set, the Pay button shows "Online payment is not switched on yet" and the bursary records payments by hand as before.

1. **Get a key.** Sign up at **paystack.com**, finish the business verification, then open **Settings → API Keys & Webhooks**.
2. **Start in test mode.** Copy the test secret key (`sk_test_…`) and use it first. Test money is not real money.
3. **Add the variables** in Vercel (**Project → Settings → Environment Variables**), then redeploy:

   | Name | Value |
   |---|---|
   | `PAYSTACK_SECRET_KEY` | `sk_test_…` (later `sk_live_…`) |
   | `NEXT_PUBLIC_APP_URL` | `https://your-domain` — the address Paystack sends parents back to |

   Keep the key on the server only. Never name it `NEXT_PUBLIC_…` — anything with that prefix is baked into the browser bundle and anyone could read it.
4. **Set the webhook.** In **Settings → API Keys & Webhooks → Webhook URL**, enter:

   ```
   https://your-domain/api/paystack/webhook
   ```

   No `localhost` here — Paystack must be able to reach the live site, so add it after the first deploy. The webhook is what marks a payment received when a parent closes the tab before returning to the portal.
5. **Update the database.** From your machine, with `DATABASE_URL` pointing at the production database:

   ```bash
   npx prisma db push
   ```

   This adds the `checkoutUrl` column on `Payment`, which stores an open checkout so a second click reuses it instead of starting another one, and the `sessionVersion` column on `User`, which lets a password change sign out other devices.
6. **Test with a test key.** Log in as a parent, open **Portal → Pay online** and pay with Paystack's test card:

   - Card `4084 0840 8408 4081`, any future expiry date, CVV `408`
   - PIN `0000`, OTP `123456`

   The balance should drop on the portal and the payment should appear on the invoice in **Admin → Fees** with its reference and channel.
7. **Go live** when the run above is right: swap in the live secret key (`sk_live_…`), redeploy, and keep the same webhook URL.

### What protects the school and the parent

- **Only the bank's word counts.** A payment is credited only from a webhook whose signature matches `PAYSTACK_SECRET_KEY`, or from Paystack's own verify call when the parent returns to the portal. A forged request cannot mark a fee as paid.
- **No double credit.** The webhook and the return trip can both report the same payment; the invoice is only credited once.
- **A slow or missed webhook loses nothing.** If the parent returns first, the portal asks Paystack directly, and a payment that arrives late is still credited.
- **One open checkout per invoice.** Clicking Pay again returns the same checkout link instead of opening a second one, so a double click cannot take the fee twice.
- **Overpayments are never swallowed.** If a parent pays more than the balance (two tabs, a late old checkout), the full amount is credited and the difference is written to the audit log for the bursary to refund or carry forward.
- **A failed start charges nobody.** If Paystack cannot be reached, the attempt is marked failed, the parent is told to try again or pay at the bursary, and nothing is owed.

If a parent says money left their account but the portal still shows the balance, check **Admin → Fees** for the invoice, then search the reference in the Paystack dashboard. Do not record it by hand as well until you have confirmed it is not there.

## 7. After go-live checklist

- [ ] Log in at `/login` with your super admin account
- [ ] Create the Administrator / Principal / VP / Bursar accounts in **Admin → Users**
- [ ] Change their temp passwords
- [ ] Post the first real news item (delete the 4 demo posts)
- [ ] Replace placeholder fees in `src/content/siteContent.ts` (they also appear in the Admissions table)
- [ ] Test the application form on a phone — the reference number should appear in **Admin → Applications**
- [ ] If using Paystack, set the webhook URL and make one test payment
- [ ] Download a backup from **Admin → Backups** and keep the file somewhere safe

## Troubleshooting

- **Anything looks broken after a deploy** → sign in as the owner or an administrator and open **Admin → System health**. It tests the database connection, the sign-in table and its new columns, the owner account, the fee and payment tables, `AUTH_SECRET` and `DATABASE_URL`, and shows the database's own error when something is missing. Do this first: it usually names the exact fix.
- **"Error 500" on pages that read the DB** → the seed hasn't run on the production DB (repeat step 4's `db:setup:prod`).
- **Login says "Wrong email or password"** → run the seed, or reset the password in Admin → Users. Resetting a password there also signs that account out everywhere.
- **Sign-in says "Sign-in is having a problem right now"** → the login API could not read the database. The message under it names the cause and the fix, because Admin → System health needs a session that the same fault is preventing. You can also open `https://your-domain/api/status` in a browser — it answers `{"ok":false,"code":…}` with the same sentence and never prints the connection string. The usual causes: `DATABASE_URL` is missing (add it in Vercel and redeploy), the hosted database has no tables yet (run step 4's `db:setup:prod` — a missing `sessionVersion` on `User` fails every sign-in), the connection string is stale (copy it from Neon again, pooled host), or nobody has been seeded so there is no account to sign in with. If none of that fits, the deployment's Function logs have the full error.
- **Local dev suddenly says the client and `DATABASE_URL` disagree** → the last thing you generated was the Postgres client. Run `npm run db:local` (or `npm run dev`, which does it first). The two clients cannot be installed at the same time, and the swap is one command.
- **A user was signed out after a password change** → expected: changing a password (or an admin resetting it) invalidates every other session. The device that made the change stays signed in.
- **Images broken** → files go in `public/images/` using the filenames the pages reference; the list in `docs/REAL-CONTENT-CHECKLIST.md` covers the photos still to be supplied.
