# Colin AI Node

A zero-budget personal project combining a GitHub Pages dashboard, an Android status agent, and an optional private AI gateway.

## Current build status

- Dashboard source updated with Android node status, AI gateway connection testing, and a chat interface.
- Android agent reports basic device/runtime status on the phone's loopback address only.
- Cloudflare Worker source and deployment configuration are included.
- GitHub Actions deployment workflow is prepared; it requires four repository secrets before it can deploy.
- No customer compute jobs, public remote execution, payments, or income are enabled.

## Open the dashboard

https://colindivunode.github.io/colin-ai-node/

If the page does not show the latest version immediately, refresh after GitHub Pages finishes publishing the latest commit.

## Android node

The agent is in `android-node/server.py`. It listens only on `127.0.0.1:8765` and provides read-only `/health` and `/status` endpoints.

Run from Termux in the repository folder:

```sh
python android-node/server.py
```

Keep Termux running while checking the phone from the dashboard. This agent does not accept remote commands or run workloads.

## AI gateway

The Worker source is `cloudflare-worker/src/index.js`; its Wrangler configuration is `cloudflare-worker/wrangler.toml`.

Follow [cloudflare-worker/DEPLOYMENT.md](cloudflare-worker/DEPLOYMENT.md) for the one-time setup. The deployment workflow is `.github/workflows/deploy-worker.yml` and requires these GitHub Actions repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `GEMINI_API_KEY`
- `APP_ACCESS_TOKEN`

Never put secrets in HTML, JavaScript source, README files, or public commits. The dashboard accepts the Worker URL and private app token at runtime and does not save them.

The gateway currently targets Google's `gemini-3.8-flash` Developer API model. API availability, free quota, and regional eligibility must be confirmed in the Google account before use. Do not enable billing for this zero-budget project.

## Income and safety

This project is not an income source yet. It does not mine cryptocurrency, rent out compute, have customers, or guarantee earnings. Do not pay registration fees or buy tokens to use this prototype. A real earning service would still need a safe workload design, customer demand, usage controls, terms, monitoring, and a verified payment/withdrawal route for Papua New Guinea.
