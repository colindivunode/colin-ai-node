# Colin AI Node gateway deployment

The gateway uses Cloudflare Workers AI directly, so no separate Gemini API key is needed.

## One-time GitHub setup

In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret** and add these three secrets:

- `CLOUDFLARE_API_TOKEN`: a Cloudflare account API token with **Workers Admin** permission, scoped to the account where the Worker will be created. This is needed for the first deployment. Keep the token private.
- `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare account ID.
- `APP_ACCESS_TOKEN`: a long, random private password used by the dashboard to authenticate.

Never share these secrets or put them in a public file.

## Deploy

After the three repository secrets exist, open **Actions → Deploy Colin AI Gateway → Run workflow**. The workflow deploys the Worker, then stores APP_ACCESS_TOKEN as a Cloudflare Worker secret.

The expected Worker URL is:

`https://colin-ai-node-gateway.<your-workers-subdomain>.workers.dev`

Copy the actual URL shown by Cloudflare after deployment. In the Colin AI Node dashboard, enter that URL and the same APP_ACCESS_TOKEN, then choose **Test AI connection**.

## Zero-budget limits

Cloudflare Workers AI currently includes 10,000 Neurons per day at no charge on the Workers Free plan. When the free allowance is exhausted, free-plan requests stop until the daily reset; do not upgrade or add billing for this project. Model availability and limits can change.

## Important limits

- The Android agent is a read-only local status reporter. It does not execute remote jobs.
- This is a personal AI prototype, not a public customer service.
- Do not expose the Android status server to the public internet.
- No earnings are enabled or guaranteed.
