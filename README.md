# Fuá

Fuá’s Home page introduces its community focus in Zürich. About, events, participation, support and contact are sections of the Home page. The review uses illustrative photography and three example event previews.

The site uses React, Vite and i18next. English is the default, with German and French available through the language selector. The browser remembers the selection. Contact and support inquiries use Fuá’s official email.

## Local development

Use Node.js 22.12 or newer.

```sh
cd frontend
npm ci
npm run dev
```

Run `npm run build` to write the production bundle to `frontend/dist/` and `npm run preview` to check it locally.

## Vercel production settings

Use `main` as the production branch. Set the root directory to `frontend`, choose Vite, install with `npm ci`, build with `npm run build`, and use `dist` as the output directory. The app uses Home section links and requires no SPA rewrite or environment variables.

The review HTML and response headers currently request `noindex, nofollow`. Remove those directives once public indexing is approved.

See the [design system](docs/DESIGN_SYSTEM.md) for colors, typography and Home layout details.

## Home page screenshots

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Desktop Fuá Home page](docs/screenshots/desktop.webp) | ![Mobile Fuá Home page](docs/screenshots/mobile.webp) |

Developed by [Lorena Ferreira](https://lorenaferreira.dev).
