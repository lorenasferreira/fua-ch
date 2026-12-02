# Fuá

Fuá’s multilingual institutional website introduces the organization’s community focus in Zürich and gives visitors a place to explore activities, participation and support.

The Home page is in the first client-review phase. The English, German and French copy is provisional. The page labels illustrative photography and event ideas, and marks contact, social and donation details as pending. Final copy, approved images and confirmed details are awaiting client input.

## Features and stack

- Responsive single-page Home with section navigation, a mobile menu, and event and donation information dialogs.
- English by default, with German and French available through a language selector. The browser remembers the selection when local storage is available.
- React, Vite, i18next, react-i18next, CSS Modules, and self-hosted Fraunces and Montserrat.

## Project structure

| Location | Contents |
| --- | --- |
| `frontend/` | Vite app and npm lockfile |
| `frontend/src/locales/` | English, German and French translations |
| `frontend/src/tokens.css` | Shared color, typography and layout tokens |
| `frontend/public/images/` | Website photography |
| `docs/` | Design system and implementation screenshots |

See the [Fuá design system](docs/DESIGN_SYSTEM.md) for brand and layout details.

## Local development

Use Node.js 22.12 or newer.

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Production build

```sh
cd frontend
npm ci
npm run build
npm run preview
```

Vite writes the static production site to `frontend/dist/`. The package currently provides development, build and preview commands.

## Home page screenshots

These images show the implemented English Home page.

| Desktop · 1440px | Mobile · 390px |
| --- | --- |
| ![Desktop implementation of the Fuá Home page](docs/screenshots/desktop.webp) | ![Mobile implementation of the Fuá Home page](docs/screenshots/mobile.webp) |

Developed by [Lorena Ferreira](https://lorenaferreira.dev).
