# The Dock | CodingWithMBJ

An interactive personal portfolio by Mohamed Jalloh, a frontend-focused software engineer. The Dock explores how a compact navigation surface can coordinate an entire portfolio experience without sacrificing responsive layouts or keyboard access.

## Features

- Theme-aware opening bubble: tap to switch theme, hold for three seconds to unlock, or use the keyboard-accessible unlock control.
- Draggable desktop dock with ambient lighting, section transitions and a five-second theme-button hold to return to the intro.
- Responsive Home workspace with frontend/backend technology exploration and compact-device dialogs.
- Professional experience, education and project case studies.
- Engineering journal with a Coming Soon overlay; publishing is disabled in V1.
- Contact form using Formspree and persistent light/dark themes.
- Reduced-motion handling and direct section URLs.

## Stack

React, TypeScript, Vite, vanilla CSS, React Router, Lucide, React Icons, ESLint, Vitest and Playwright (development testing). No custom backend is required for V1.

## Architecture

```text
src/
  app/          Application shell, routes and section lifecycle
  features/     About, ambient, blog, contact, dock, home, opening,
                projects and theme
  shared/       Reusable hooks
  styles/       Global design tokens, reset and typography
  App.tsx
  main.tsx
public/         Static assets
e2e/            Browser interaction tests
```

The application uses reducer-based state machines for section navigation and the Home stack explorer. The opening sequence uses a dedicated hook. Positioning, dragging and floating are separate transform layers so they can be coordinated without overwriting each other. CSS handles visual transitions; completion events advance the lifecycle. Typed content data is separated from presentation. The shared long-press hook distinguishes short presses from sustained gestures and cancels interrupted holds.

## Local development

Use a Node.js version supported by the installed Vite release (Node 22.12+ is a suitable baseline; use a current supported LTS).

```sh
npm ci
npm run dev
```

For contact submissions, create `.env.local` in the project root:

```dotenv
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

Replace the placeholder with your own endpoint. Vite exposes `VITE_` variables to the browser; never put private credentials in them. Without an endpoint, contact submission is not configured.

## Verification

```sh
npm run lint
npm run test:run
npm run build
npx playwright install chromium
npm run test:e2e
```

Vitest covers the application and Home lifecycle reducers. Playwright checks the production preview for theme persistence, timed opening/return gestures, cancellation, keyboard unlock/focus, direct Blog navigation and reduced motion. The browser suite requires a fresh production build and an unused port 4173. It does not submit real contact messages. Use `npm run test:e2e:ui` for interactive debugging. Browser tests do not establish full accessibility or cross-browser compliance.

## Deployment

Build with `npm run build` and publish `dist/` on a static host. Configure the host to serve `index.html` for non-file application routes (`/home`, `/about`, `/projects`, `/blog`, `/contact`) so direct links and refresh work. Set the Formspree endpoint in the hosting build environment before building. Verify live navigation, contact delivery and theme persistence after deployment. Hosting-specific configuration and final domain metadata are deferred until the host is selected.

## Release scope

V1 focuses on the portfolio experience. Journal publishing, additional project screenshots and repository links, and a downloadable résumé are deferred. Project statuses distinguish completed work from work in progress and planned projects.

## Author

Mohamed Jalloh — CodingWithMBJ

- GitHub: https://github.com/CodingWithMBJ
- LinkedIn: https://www.linkedin.com/in/abooabdillaahmbj/
