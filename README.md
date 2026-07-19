# DevForge

A dashboard for developers to track projects, tasks, and notes — built with React, Vite, and Tailwind CSS.

## Features

- **Dashboard** — at-a-glance stats across projects, tasks, and notes
- **Projects** — create, update, and track project progress
- **Tasks** — manage tasks with priority and completion status
- **Notes** — jot down and organize notes by category
- **Search** — quick search across projects, tasks, and notes from the navbar
- **Notifications** — in-app notification panel
- **Dark / Light mode** — theme toggle with preference saved locally

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Recharts](https://recharts.org/) — analytics charts
- [Framer Motion](https://www.framer.com/motion/) — animations
- [React Icons](https://react-icons.github.io/react-icons/)
- [Axios](https://axios-http.com/)

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This starts the Vite dev server (default: `http://localhost:5173`).

### Build

```bash
npm run build
```

Outputs a production build to the `dist/` folder.

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── components/     # Reusable UI components (cards, modals, navbar, sidebar, ui/)
├── context/        # React context providers (app state, theme, notifications, toasts)
├── data/           # Seed/mock data
├── hooks/          # Custom hooks
├── layouts/        # Page layout wrappers
├── pages/          # Route-level pages (Dashboard, Projects, Tasks, Notes, Settings, etc.)
├── routes/         # App routing config
├── services/       # API service layer
├── utils/          # Helpers and constants
└── index.css       # Global styles and Tailwind entry point
```

## Notes

- Theme preference is stored in `localStorage` under `devforge_theme`.
- `AppRoutes.jsx` currently wires up Dashboard, Projects, Tasks, Notes, and Settings — Analytics, DSA Tracker, and Resources pages exist in `src/pages/` but aren't yet connected to a route.
