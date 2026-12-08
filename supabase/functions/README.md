# Payment module (Stripe) — Supabase Edge Functions

Deployed, but **inactive** until both secrets are set in Supabase → Edge Functions → Secrets and the seller turns on
Seller Central → Налаштування → «💳 Онлайн-оплата». Until then checkout works as before (order without online payment).

| Function | JWT | What it does |
|---|---|---|
| `payments-checkout` | no (checks user token itself) | prices the cart on the server (`checkout_quote` → `private.quote_order`), saves it in `checkout_sessions`, opens Stripe Checkout |
| `art-pay` | no (secret request key) | custom painting / weaving: Stripe Checkout for the deposit (after the buyer accepts the price) or the balance (after they approve the finished piece); the amount comes from `art_requests`. `payments-webhook` then calls `art_paid_stripe` (schema 54) |
| `backup-files` | yes (owner with 2FA via `am_i_owner`) | Seller Central → Резервні копії → «Повна копія проєкту»: signed links (1 h) to every file in Storage, so the browser can put them into the ZIP |
| `captcha-pass` | no | Cloudflare Turnstile: checks the widget token with the secret `TURNSTILE_SECRET` and returns a one-time pass (10 min) for the contact form and art requests (schema 62). Without the secret → `{pass:null, off:true}` |
| `payments-webhook` | no (Stripe signature) | on payment creates the order (already paid) + `payments` row; on refund updates the order; sold-out → automatic refund |
| `payments-status` | no | thank-you page polling by checkout id; `?ping=1` → `{configured, on}` |
| `payments-refund` | yes (admin with 2FA via `am_i_admin`) | refund from Seller Central order page |

Secrets: `STRIPE_SECRET_KEY` (sk_test_… first), `STRIPE_WEBHOOK_SECRET` (whsec_…), optional `SITE_ORIGINS`.
Webhook URL: `https://wkbrbrykqjdyovtdxflo.supabase.co/functions/v1/payments-webhook` — events: checkout.session.completed,
checkout.session.async_payment_succeeded, checkout.session.expired, charge.refunded.
Note: when deploying, the import path `../_shared/pay.ts` was packaged as `./_shared/pay.ts`.

## Chat attachments

| Function | JWT | What it does |
|---|---|---|
| `chat-files` | no (checks the visitor's secret chat key) | `upload` → one-time signed upload URL into `chat-media/c/<key>/`; `read` → signed URLs (1 h) for files of that visitor's own conversation |
| `art-files` | no (checks the secret request key) | `upload` → one-time signed upload URL into `art-media/r/<key>/` (only while the paintings page is open and the request isn't sent); `read` → signed URLs (1 h) of that request's photos and progress files |

Bucket `chat-media` is private; the seller reads/uploads directly (admin policies). See `supabase/schema/15_chat_files.sql`.

## Email (Seller Central → Налаштування → Пошта)

| Function | JWT | What it does |
|---|---|---|
| `mail-test` | yes (shop owner) | sends a test email to the owner's own address through the configured service |

`_shared/mail.ts` — `mailConfig(db)` (provider + key from Vault via `service_mail_secret()`, sender from `store_settings`) and
`sendMail()` for Resend / Brevo / Postmark / SendGrid and for a hosting mailbox over SMTP (nodemailer; port 465 — Edge Functions cannot use 25/587). The API key is entered in Seller Central and stored only in Vault
(`supabase/schema/50_mail_service_key.sql`); it is not an Edge Function secret.
