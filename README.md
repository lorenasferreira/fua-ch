# Fuá

Fuá’s institutional website introduces its community focus in Zürich and provides pages for events, participation, donations and contact.

The client review covers six responsive pages and a branded page for unknown routes. English is the default, with Swiss Standard German also available. The browser remembers the selected language. French resources are retained for future use. An existing French browser preference falls back to English.

The site uses the client’s institutional content and founders’ photo. Events link to Luma and online donations use RaiseNow. See [integration configuration and limitations](docs/INTEGRATIONS.md) and the [client review checklist](docs/CONTENT_CHECKLIST.md).

## Pages

| Page | Route |
| --- | --- |
| Home | `/` |
| About Us | `/about` |
| Events | `/events` |
| Get Involved | `/get-involved` |
| Donate | `/donate` |
| Contact | `/contact` |

## Project structure

| Location | Contents |
| --- | --- |
| `frontend/` | React and Vite app, npm lockfile and Vercel configuration |
| `frontend/src/locales/` | English, German and French copy managed with i18next |
| `frontend/src/content.js` | Route definitions and confirmed public URLs and email |
| `frontend/src/assets/` | Fuá brand artwork |
| `frontend/public/images/` | Home photography and optimized founder portraits |
| `frontend/src/tokens.css` | Shared colors, typography and layout tokens |
| `docs/` | [Design system](docs/DESIGN_SYSTEM.md), [content checklist](docs/CONTENT_CHECKLIST.md), [integrations](docs/INTEGRATIONS.md) and review screenshots |

## Local development

Use Node.js 22.12 or newer.

```sh
cd frontend
npm ci
npm run dev
```

To check the production bundle, run `npm run build` and `npm run preview` from `frontend/`. Vite writes the bundle to `frontend/dist/`.

## Vercel review configuration

When publication is approved, import the GitHub repository in Vercel and use these project settings. [Vercel’s Vite deployment guide](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas)

| Setting | Value |
| --- | --- |
| Production Branch | `main` |
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment variables | None required |

The [Vercel configuration](frontend/vercel.json) serves the app for direct page URLs. The app renders its branded 404 for unknown URLs reached through the SPA fallback. Those rewritten responses can carry HTTP 200.

During review, the HTML robots meta tag and Vercel’s `X-Robots-Tag` header request `noindex, nofollow`. The robots file allows crawlers to read those directives. Remove both directives when public indexing is approved. Keep local environment files, credentials, build output and Vercel project metadata out of Git.

## Home page screenshots

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Desktop Fuá Home page](docs/screenshots/desktop.webp) | ![Mobile Fuá Home page](docs/screenshots/mobile.webp) |

Developed by [Lorena Ferreira](https://lorenaferreira.dev).
