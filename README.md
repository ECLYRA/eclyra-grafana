# Eclyra Security Posture — Grafana integration

> **🔒 PRO-ONLY — requires the Eclyra Pro REST API (`/api/v1`).**

> **📦 Marketplace status:** Dashboards + self-host app plugin available here now. grafana.com dashboards library submission **pending publication**.

Visualize your [Eclyra](https://eclyra.dev) autonomous-pentest results in
Grafana: a **security-posture dashboard** that mirrors the Eclyra web app —
overview KPIs, findings over time, severity/status distributions, campaigns,
targets, a full vulnerabilities table, MITRE ATT&CK, technologies, remediation
pull-requests and derived **retest verdicts** — with a full
overview → campaign → finding → evidence-metadata → remediation drill-down.

Two ways to run it:

1. **Dashboard + Infinity datasource** (no build, no install) — import one JSON,
   point the [Infinity datasource](https://grafana.com/grafana/plugins/yesoreyeram-infinity-datasource/)
   at your Eclyra REST API. Works on Grafana Cloud and self-hosted.
2. **Self-hosted App plugin** with a Go backend datasource that keeps your
   Eclyra token in `secureJsonData` — **Private signature (free)**, for teams
   that prefer a native, token-secured datasource.

> **Safe by design.** The dashboards render **safe fields only** — never a finding
> description, evidence, raw request/response, or report body. Evidence is shown
> as **counts/booleans only** (the Eclyra two-key redaction rule). All synthetic
> screenshots below use the bundled **Demo Shop** dataset.

## ⭐ Eclyra ecosystem

Eclyra is open-source — **a star really helps us grow.** [![Star the Eclyra core](https://img.shields.io/github/stars/ECLYRA/ECLYRA?style=social&label=Star%20Eclyra)](https://github.com/ECLYRA/ECLYRA)

🌐 **Website:** [eclyra.dev](https://eclyra.dev) · 📚 **Docs:** [docs.eclyra.dev](https://docs.eclyra.dev) · ⭐ **Star the core:** [github.com/ECLYRA/ECLYRA](https://github.com/ECLYRA/ECLYRA)

**Install the integrations, right where you work:**

| Platform | Get it |
|---|---|
| VS Code | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Eclyra.eclyra-vscode) |
| JetBrains | [JetBrains Marketplace](https://plugins.jetbrains.com/plugin/34497-eclyra) |
| GitHub Actions | [GitHub Marketplace](https://github.com/marketplace/actions/eclyra-pentest) |
| GitLab CI/CD | [CI/CD Catalog](https://gitlab.com/explore/catalog/ECLYRA/eclyra-scan) |
| Jenkins | [Download the .hpi](https://github.com/ECLYRA/eclyra-jenkins/releases) |
| Client & CLI | [npm: @eclyra/client](https://www.npmjs.com/package/@eclyra/client) |

## Screenshots

Rendered against the synthetic **Demo Shop** dataset (`demo-shop.local`, zeroed
secrets) in a real Grafana via the Infinity datasource. Aggregate/metadata only —
no evidence, no report bodies, no tokens.

**Walkthrough** — a recording of the dashboard in a live Grafana ([watch the full video](docs/videos/grafana-tour.mp4)):

[![Grafana walkthrough of the Eclyra security posture dashboard](docs/videos/grafana-tour.gif)](docs/videos/grafana-tour.mp4)

**Security posture — overview**

![Security posture overview: KPI tiles, last campaigns and targets at risk](docs/screenshots/overview.png)

**Vulnerabilities table** (safe fields only, every column filterable, click a title to drill down)

![Vulnerabilities table with severity and status colouring](docs/screenshots/vulnerabilities.png)

**Findings over time · Severity distribution · MITRE ATT&CK**

![Findings over time, severity and status distribution, MITRE ATT&CK, category breakdown and technologies](docs/screenshots/trends-severity-mitre.png)

**Remediation pull-requests · Retest verdicts**

![Remediation pull requests and retest verdicts](docs/screenshots/remediation-retest.png)

## Install — dashboard + Infinity datasource (recommended, no build)

1. **Install the Infinity datasource** (free, Grafana-Catalog-signed):
   Grafana → *Connections → Add new connection → Infinity*
   (`yesoreyeram-infinity-datasource`). On Grafana Cloud it is one click.
2. **Add a Eclyra datasource** of type *Infinity*. If your Eclyra Pro API
   requires a token, set **Authentication → Bearer Token** to your Pro / API token
   (stored in `secureJsonData`, server-side only). Optionally set **Security →
   Allowed hosts** to your Eclyra host (SSRF hardening).
3. **Import the dashboard**: Grafana → *Dashboards → New → Import* → upload
   [`dashboards/eclyra-security-posture.json`](dashboards/eclyra-security-posture.json).
4. Set the dashboard variables:
   - **Eclyra datasource** → the Infinity datasource from step 2
   - **Eclyra API base URL** → e.g. `https://eclyra.example.com` (no trailing slash)

That's it — the panels query `‹base›/api/v1/dashboard/overview`,
`/vulnerabilities`, `/campaigns`, `/targets`, `/pull-requests`, `/retest/{id}` and
`/vulnerabilities/{id}/evidence-meta`.

### Instant preview (no Eclyra backend)

Import [`dashboards/eclyra-security-posture-demo.json`](dashboards/eclyra-security-posture-demo.json)
instead — it is pre-wired to the bundled **Demo Shop** fixtures on GitHub raw and
renders immediately with any Infinity datasource.

## Install — self-hosted App plugin (Private signature = free)

For a native, token-secured datasource (Go backend), install the app plugin from
[`plugin/`](plugin/). It is **not** Catalog-signed (that requires a paid commercial
signature for a vendor plugin); run it under a **Private signature** or as an
allow-listed unsigned plugin on your own instance:

```bash
# Grafana config (grafana.ini or env)
GF_PLUGINS_ALLOW_LOADING_UNSIGNED_PLUGINS=eclyra-securityposture-app,eclyra-securityposture-datasource
```

Download `eclyra-securityposture-app.zip` from
[Releases](https://github.com/ECLYRA/eclyra-grafana/releases), unzip into your
Grafana plugins directory, restart Grafana, enable the app, then add a
**Eclyra** datasource: set **Base URL** + **Eclyra token** (kept in
`secureJsonData`). The backend's `CheckHealth` calls `GET /api/v1/system/info` and
reports the edition + contract version. To build from source, see
[`plugin/README.md`](plugin/README.md) (`npm ci && npm run build` + `mage -v build:linux`).

## Local test lab (docker-compose)

```bash
python3 scripts/gen_fixtures.py       # (re)generate the Demo Shop dataset
python3 scripts/gen_dashboards.py     # (re)generate the dashboards
docker compose up                     # Grafana + Infinity + Eclyra mock
# open http://localhost:3009  (admin / admin) → folder "Eclyra"
```

The mock (`fixtures/mock_server.py`) serves the exact Eclyra REST shapes and
honours query filters, so the production dashboard runs against it unchanged.
Pin a Grafana version with `GRAFANA_TAG=10.4.7 docker compose up`.

Automated assertions (data renders + no forbidden field is ever selected):

```bash
bash scripts/test-local.sh
```

## Panels

| Panel | Source endpoint | Type |
|---|---|---|
| Estate KPIs, Active campaigns, Critical/High, Exploited/Confirmed, Remediation rate | `/dashboard/overview`, `/campaigns` | Stat / Gauge |
| Findings over time (by severity) | `/campaigns` (date + stats) | Time series |
| Severity distribution / Status distribution | `/dashboard/overview` | Bar gauge / Pie |
| Last campaigns / Targets at risk | `/campaigns`, `/targets` | Table (drill-down links) |
| Vulnerabilities (filterable, safe fields) | `/vulnerabilities` | Table |
| MITRE ATT&CK / Category breakdown | `/vulnerabilities` | Bar chart |
| Technologies | `/targets` (flattened) | Table |
| Pull requests (remediation) | `/pull-requests` | Table |
| Retest verdicts / Retest detail | `/retest/{id}` | Stat / Table |
| Campaign / Finding / Evidence-metadata detail | `/campaigns/{id}`, `/vulnerabilities/{id}`, `/vulnerabilities/{id}/evidence-meta` | Stat / Table |

**MTTR is intentionally not shown**: the Eclyra data model carries no
per-finding open/close timestamps, so it cannot be computed honestly.

## Compatibility

| Component | Supported |
|---|---|
| Grafana | **≥ 10.4** (tested 10.4.7, 13.2, 13.3 Cloud) |
| Infinity datasource | `yesoreyeram-infinity-datasource` (free, Catalog-signed) |
| Eclyra | Pro REST API (`/api/v1`), contract version `1`. |
| App plugin backend | Go (linux/amd64 shipped; build others with `mage`) |

## Security & privacy

- **Safe fields only.** No panel selects `description`, `evidence`, `raw`, `logs`,
  `commands`, `payloads` or `extracted_data`. `scripts/test-local.sh` fails the
  build if any dashboard does. The Go backend re-applies the same allowlist.
- **Evidence = metadata only.** The evidence panel shows presence + counts via
  `/vulnerabilities/{id}/evidence-meta` — never content (two-key redaction rule).
- **Secrets never leak.** The Eclyra token lives in the datasource
  `secureJsonData` (server-side); it is never returned to the browser, logged, or
  embedded in a dashboard. CI secrets are read from GitHub Actions secrets only.
- **SSRF hardening.** Set the Infinity datasource **Allowed hosts** to your
  Eclyra host; the Go backend only ever calls its configured base URL.
- Treat all finding/target data as untrusted — tables render data, never HTML.

## CI

- **`.github/workflows/deploy.yml`** — on push to `main`, tag, or manual dispatch:
  idempotently provisions the Eclyra Infinity datasource + imports the dashboards
  into the Grafana instance defined by the `GRAFANA_URL` / `GRAFANA_SA_TOKEN`
  repository secrets.
- **`.github/workflows/validate.yml`** — builds the app plugin and runs the
  official Grafana **plugin-validator** on it.

## License

MIT © 2026 Eclyra. See [LICENSE](./LICENSE).

## Eclyra ecosystem

Eclyra is an open-source, AI-powered penetration testing platform. It runs a full autonomous assessment and this integration brings the results into your Grafana workflow.

- ⭐ **Flagship (star it):** https://github.com/ECLYRA/ECLYRA
- 📚 **Docs:** https://docs.eclyra.dev
- 🌐 **Website:** https://eclyra.dev
- 🔗 **Related integrations:** [Splunk](https://github.com/ECLYRA/eclyra-splunk) 
