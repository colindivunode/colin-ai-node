# Colin AI Node gateway deployment

The gateway source is ready. Deployment requires a Cloudflare account and a Gemini Developer API key. Do not add keys to source files or commit them.

## One-time GitHub setup

In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret** and add these four secrets:

- `CLOUDFLARE_API_TOKEN`: a Cloudflare API token with permission to edit Workers for this account.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID.
- `GEMINI_API_KEY`: a Gemini Developer API key. Check the account's available free-tier quota before using it; do not enable billing for this zero-budget project.
- `APP_ACCESS_TOKEN`: a long, random private password used by the dashboard to authenticate.

Use a unique random value for APP_ACCESS_TOKEN. Never share it or put it in a public file.

## Deploy

After the four repository secrets exist, open **Actions → Deploy Colin AI Gateway → Run workflow**. The workflow installs Wrangler, stores the two AI secrets in Cloudflare, and deploys the Worker.

The expected Worker URL is:

`https://colin-ai-node-gateway.<your-workers-subdomain>.workers.dev`

Copy the actual URL shown by Cloudflare after deployment. In the Colin AI Node dashboard, enter that URL and the same APP_ACCESS_TOKEN, then choose **Test AI connection**.

## Important limits

- The Android agent is a read-only local status reporter. It does not execute remote jobs.
- The AI gateway uses Gemini API quota. Free access and quotas depend on Google's current eligibility and account limits; usage is not guaranteed to be free or unlimited.
- This project does not currently earn money, accept customer jobs, or guarantee income.
- Do not expose the Android status server to the public internet.
