# Colin AI Node — optional AI gateway deployment

The dashboard and Android monitor can be used without the AI gateway. The gateway is optional and does not generate income.

## Why deployment is not automatic

The gateway is deployed into a Cloudflare account. GitHub cannot create or authorize that account on the owner's behalf. The last deployment attempt reached the secret-validation step and stopped because the required private credentials were not present.

## Required private GitHub Actions secrets

In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:

- `CLOUDFLARE_API_TOKEN`: Cloudflare API token with Workers deployment permission, scoped to the correct account.
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare account ID.
- `APP_ACCESS_TOKEN`: a long, random private password for dashboard authentication.

Never publish or send these values to anyone. Do not put them in HTML, JavaScript, README files, or public commits.

## Deploy after the secrets exist

Open **Actions → Deploy Colin AI Gateway → Run workflow**. After a successful deployment, copy the actual `.workers.dev` URL shown by Cloudflare. In the dashboard, enter that URL and the same private app token, then choose **Test AI connection**.

## Free-plan caution

Cloudflare model access and free allowances can change. Do not enable billing or upgrade for this zero-budget project. If the free allowance is unavailable or exhausted, wait for its reset rather than paying.

## Scope and safety

- The Android agent is read-only and bound to the phone's loopback interface.
- It does not execute arbitrary remote jobs.
- This gateway is a private personal AI prototype, not a customer-facing paid service.
- No income, customer bookings, or withdrawals are enabled or guaranteed.
