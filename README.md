# Colin AI Node

A zero-budget personal project with a GitHub Pages dashboard, a read-only Android device monitor, and an optional private AI gateway.

## Live dashboard

https://colindivunode.github.io/colin-ai-node/

GitHub Pages deployment is enabled. The latest site build completed successfully on 25 December 2026.

## Android device monitor

The Termux agent is `android-node/server.py`. It listens only on `127.0.0.1:8765` and reports device architecture, Python version, available RAM, free storage, and agent uptime through read-only `/health` and `/status` endpoints.

Run it from the repository folder in Termux:

```sh
python android-node/server.py
```

Keep Termux open while using the dashboard's phone-node check. The agent does not accept remote commands, execute customer jobs, mine cryptocurrency, or expose the phone to the public internet.

## Optional private AI gateway

The Worker source is `cloudflare-worker/src/index.js`; configuration is in `cloudflare-worker/wrangler.toml`. It uses Cloudflare Workers AI with the GLM-4.7-Flash model. Official model documentation: https://developers.cloudflare.com/workers-ai/models/glm-4.7-flash/

The GitHub Actions workflow is `.github/workflows/deploy-worker.yml`. It cannot deploy until the repository owner adds these three private GitHub Actions secrets:

- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with Workers deployment permission.
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID.
- `APP_ACCESS_TOKEN` — a long, random private password for dashboard-to-Worker authentication.

The most recent gateway deployment attempt stopped at the required-secret check because these secrets are not present. This is an external account-authorization step; no credentials are stored in this repository. Never paste secrets into source files, chat, or public commits.

## Income status — important

**This project is not earning money.** There are currently no customers, paid compute workloads, payout integration, or verified PNG withdrawal route. A phone dashboard and an AI chat gateway do not create income by themselves. Do not pay registration fees, buy tokens, or enable paid cloud billing for this prototype.

A genuine earning service still needs a real customer/platform that accepts this type of device, safe workload execution, customer demand, usage controls, and confirmed payment/withdrawal support in Papua New Guinea. This repository intentionally does not fake earnings or run unknown remote code on your phone.
