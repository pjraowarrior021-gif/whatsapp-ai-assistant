<div align="center">

<img src="docs/images/hero-banner.jpg" alt="WhatsApp AI: Privacy-First Assistant and Group Manager" width="100%" />

# WhatsApp AI Assistant & Group Manager

**Privacy-first WhatsApp AI assistant and opt-in group manager** powered by **Google Gemini**, **WhatsApp Cloud API**, and **Baileys** on **Node.js (Express)**. Designed for ₹0 hosting with zero permanent message storage.

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](package.json)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-AI-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

[Quick Start](#quick-start) · [Commands](#commands) · [Group Admin Docs](docs/GROUP-ADMIN.md) · [Privacy](#privacy--security) · [Deploy](#deploy)

</div>

---

## Mission Control Dashboard

<a href="docs/images/dashboard.png"><img src="docs/images/dashboard.png" alt="Mission Control dashboard showing uptime, model router, privacy guards, and group admin controls" width="100%" /></a>

Open `http://localhost:3000/dashboard` after `npm start` for live telemetry, privacy guards, model routing, knowledge base controls, and opt-in group moderation.

## Highlights

- **Multimodal Gemini assistant:** Text, voice notes, images, PDFs/docs, YouTube summaries, Instagram reels, webpage digests, and location snapshots with automatic fallback models.
- **Built-in productivity:** Scheduled reminders (`/remind`), to-do lists (`/todo`), dynamic personas (`coder`, `tutor`, `executive`), voice replies (`/voice on`), image generation (`/image`), and web search grounding (`/search on`).
- **Opt-in Group Administrator:** Six specialized agents with per-group switches, cross-group memory isolation, human approval queue for high-impact actions, and Emergency Stop. See **[docs/GROUP-ADMIN.md](docs/GROUP-ADMIN.md)**.
- **Observability:** Prometheus metrics (`GET /metrics`), structured JSON logs, request correlation IDs, and daily quota guards (`/usage`).

> **Note:** Personal group management uses Baileys (unofficial WhatsApp Web session) and carries account-restriction risk. Meta's official Cloud API does not access personal group chats.

## Commands

| Command | Action |
| :--- | :--- |
| `/remind 10m <text>` | Schedule a reminder (`10m`, `18:30`, or date) |
| `/todo` · `/todos` · `/done` | Manage quick tasks |
| `/persona <mode>` | Switch between `default`, `coder`, `tutor`, `executive` |
| `/search on\|off` | Toggle live Google Search grounding |
| `/voice on\|off` | Toggle voice-note audio replies |
| `/image <prompt>` | Generate an image |
| `/usage` | Check daily quota usage |

## Privacy & Security

- **Zero-disk defaults:** Volatile RAM session memory with TTL eviction and zero-content logging.
- **PII & Luhn redaction:** Strips card numbers, Aadhaar IDs, CVVs, PINs, passwords, and OTPs before prompting.
- **Strict webhook guards:** Timing-safe HMAC-SHA256 verification, phone whitelist, dual rate limiting, and streaming media size caps.

## Quick Start

```bash
npm install
cp .env.example .env    # Add GEMINI_API_KEY and WhatsApp credentials
npm run preflight       # Verify environment config
npm test                # Run unit and integration tests
npm run dev             # Development mode (or npm start for production)
```

For local Meta webhooks, expose port `3000` using Cloudflare Tunnel (`cloudflared tunnel --url http://localhost:3000`) or `ngrok`.

## Deploy

Ready for free-tier hosting with included configs:
- **Render** (standard Node web service)
- **Railway** ([`railway.json`](railway.json))
- **Koyeb** ([`koyeb.yaml`](koyeb.yaml))
- **Docker** ([`Dockerfile`](Dockerfile) / [`docker-compose.yml`](docker-compose.yml))

## License

[MIT](LICENSE)
