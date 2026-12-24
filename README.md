# Colin AI Node

A personal project for exploring an Android-hosted node and a web dashboard.

## Current status

- The dashboard is published with GitHub Pages.
- A basic read-only status service has been tested locally on an Android phone using Termux.
- The Android service reports device architecture, operating system, Python version, and timestamp.
- The service is a prototype only. It does not run AI models, accept customer jobs, provide cloud computing, or generate income.

## Android node prototype

The reference implementation is in `android-node/server.py`.

It listens only on `127.0.0.1:8765` and exposes two read-only endpoints:

- `/health` — basic service health
- `/status` — basic device and runtime information

It does not accept remote commands. Do not change the bind address to `0.0.0.0` or expose this prototype to the public internet.

### Run in Termux

From the repository folder:

```sh
python android-node/server.py
```

Leave Termux open while testing. Stop the service with `Ctrl+C`.

In a second Termux session, test it with:

```sh
curl http://127.0.0.1:8765/health
curl http://127.0.0.1:8765/status
```

## Planned work

1. Verify and document the Android agent on the phone.
2. Design a secure backend before adding any remote connectivity.
3. Integrate an AI provider only after confirming a free/affordable option and safe key storage.
4. Build useful customer-facing tools and test demand.
5. Verify a practical payment and withdrawal route for Papua New Guinea before accepting customers.

## Safety and income disclaimer

This project is not currently an income source. No rewards, customer payments, or earnings are guaranteed. Do not pay for tokens, subscriptions, or registration to use this prototype.
