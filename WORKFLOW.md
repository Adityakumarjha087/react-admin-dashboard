# How this project works

Xender ("Shoppy") is a client-side admin dashboard built with Create React App, Tailwind CSS and Syncfusion
UI components. There is **no backend and no database**: every table, chart, kanban card and calendar event is
rendered from static sample data in `src/data/dummy.js`.

## Architecture overview

```mermaid
flowchart LR
    Browser -->|GET /, /orders, /kanban ...| Static[Static host serving build/]
    Static --> IndexHTML[public/index.html<br/>pre-paint theme script]
    IndexHTML --> Index[src/index.js]
    Index --> Ctx[ContextProvider<br/>theme mode, accent colour, menu, popups]
    Ctx --> App[App.js<br/>BrowserRouter + layout]
    App --> Sidebar & Navbar & Routes[Routes -> pages/*]
    Routes --> Pages[Ecommerce, Orders, Employees, Customers,<br/>Kanban, Editor, Calendar, ColorPicker, Charts/*]
    Pages -->|import| Dummy[(src/data/dummy.js<br/>static sample data)]
    Pages --> SF[Syncfusion grids, charts,<br/>kanban, scheduler, editor]
    Ctx <-->|themeMode, colorMode| LS[(localStorage)]
```

## Main components

| Path | Responsibility |
| --- | --- |
| `public/index.html` | HTML shell; inline script applies the saved theme (or the OS preference) to `<html>` before first paint so there is no flash of the wrong theme |
| `src/contexts/ContextProvider.js` | Global state via React context: `currentMode` (Light/Dark), `currentColor` (accent), sidebar state, screen size, which navbar popup is open. Keeps the `dark` class on `<html>` in sync and persists choices to `localStorage` |
| `src/App.js` | Router and page layout (sidebar, navbar, content, footer, floating settings button) |
| `src/components/Navbar.jsx` | Menu button, dark/light toggle (sun/moon), cart / chat / notification / profile popups |
| `src/components/Sidebar.jsx` | Navigation links generated from `links` in `dummy.js` |
| `src/components/ThemeSettings.jsx` | Settings drawer: Light/Dark radio and accent colour swatches |
| `src/components/Charts/*` | Reusable Syncfusion chart wrappers (sparkline, stacked, line, pie) |
| `src/pages/*` | One component per route; Orders/Employees/Customers use `GridComponent`, Kanban uses `KanbanComponent`, Calendar uses `ScheduleComponent`, Editor uses `RichTextEditorComponent` |
| `src/App.css` | Theme CSS variables, light theme "3D" glass cards and animated background glow, reduced-motion overrides |
| `tailwind.config.js` | Tailwind with `darkMode: 'class'` and the dashboard colour tokens |

## Data model

All data lives in `src/data/dummy.js` as exported arrays/objects (e.g. `ordersData`, `employeesData`,
`customersData`, `kanbanData`, `scheduleData`, chart series, `links`, `themeColors`). Edits made in grids,
kanban or calendar only live in memory and are lost on reload.

## External services

- Syncfusion Essential JS 2 component libraries (npm) and the Syncfusion material CSS loaded from `cdn.syncfusion.com`.
- Google Fonts (Open Sans, Inter).
- A hero background image served from `i.ibb.co`.

## Theme

- Toggle in the navbar (or the Light/Dark radio in the settings drawer); stored in `localStorage.themeMode`.
- First visit follows `prefers-color-scheme`.
- Dark: black background, `#0a0a0a`/`#111` surfaces, white text, `#262626` borders.
- Light: white and green, glassy cards with layered shadows that lift and tilt slightly on hover, slowly drifting
  green glow in the background. Animations are disabled for `prefers-reduced-motion`.

## Local setup

```bash
npm ci
npm start          # dev server on http://localhost:3000
npm run build      # production build into build/
```

`.env` only sets `ESLINT_NO_DEV_ERRORS=true` for the dev server. The production build runs ESLint (Airbnb config
in `.eslintrc.js`) and fails on lint errors.

## Tests

There are no automated tests in this repository. The check before every push is a clean `CI=true npm run build`.

## Deployment

It is a static single-page app: deploy the `build/` folder to any static host (e.g. Vercel with the
Create React App preset, build command `npm run build`, output `build`). Client-side routes need a fallback to
`index.html`, which the Vercel CRA preset provides.

## Environment variables

- `ESLINT_NO_DEV_ERRORS` (development only, committed in `.env`)

No API keys or secrets are needed.
