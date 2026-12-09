# Xender - React Admin Dashboard

An admin dashboard built with React 17, Tailwind CSS and Syncfusion components: e-commerce overview, orders,
employees and customers grids, kanban board, rich text editor, calendar, colour picker and eight chart pages.
It has a dark/light theme toggle (black dark theme, white-and-green light theme), remembers your choice and
follows your OS setting on the first visit.

See [WORKFLOW.md](WORKFLOW.md) for how the project is put together.

## Screenshots

| Light | Dark |
| --- | --- |
| ![Dashboard, light theme](docs/screenshots/dashboard-light.png) | ![Dashboard, dark theme](docs/screenshots/dashboard-dark.png) |
| ![Orders page, light theme](docs/screenshots/orders-light.png) | <img src="docs/screenshots/mobile.png" alt="Dashboard on a phone" width="260"> |

## Tech stack

- React 17, React Router 6
- Tailwind CSS 3 (class-based dark mode)
- Syncfusion EJ2 React (grids, charts, kanban, scheduler, rich text editor, colour picker)

## Getting started

```bash
npm ci
npm start        # http://localhost:3000
npm run build    # production build in build/
```

All data is static sample data from `src/data/dummy.js`; no backend or API keys are needed.

## Tests

There are no automated tests yet; `npm run build` (which also runs ESLint) is the check used before each push.
