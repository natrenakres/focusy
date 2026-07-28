# Focusy

Focusy is a **local-first** (browser-only, no server) focus / Pomodoro app for people who want clarity over complexity. You create a project, add tasks to it, focus on one task at a time with the Pomodoro timer, and track your progress. All data lives in the browser's `localStorage` — no account, no server required.

For more on the vision and scope, see the product docs under [`project/docs/`](project/docs/) (mostly in Turkish).

## Features

- Project and task management (a to-do list per project)
- Timestamp-based Pomodoro timer (25 min work / 5 min short break / 15 min long break after every 4th pomodoro — durations are configurable)
- Timer stays accurate even if the tab is backgrounded or the page is reloaded
- Web notifications and a sound alert when a session completes
- Daily/weekly working-hour settings and progress tracking
- Fully client-side: your data is stored only in your own browser

## Tech Stack

- **[Vue 3](https://vuejs.org/)** (`<script setup>` SFCs) + **TypeScript**
- **[Vite](https://vitejs.dev/)** — dev server and build tool
- **[Tailwind CSS v4](https://tailwindcss.com/)** (via the `@tailwindcss/vite` plugin; theme defined in `src/style.css`)
- **[shadcn-vue](https://www.shadcn-vue.com/)** (new-york style, built on [reka-ui](https://reka-ui.com/)) — under `src/components/ui/`, managed via `components.json`
- **[@tabler/icons-vue](https://tabler.io/icons)** — icons
- **[@tanstack/vue-form](https://tanstack.com/form)** + **[zod](https://zod.dev/)** — forms and validation
- **[vue-sonner](https://vue-sonner.robinjuli.com/)** — toast notifications
- **[@vueuse/core](https://vueuse.org/)** — `useStorage` for `localStorage` persistence and other composables
- No backend; all state lives in the browser (see the architecture section in [CLAUDE.md](CLAUDE.md))

## Getting Started

### Prerequisites

- Node.js — version pinned in [`.nvmrc`](.nvmrc) (`v22.18.0`). If you use [nvm](https://github.com/nvm-sh/nvm):

  ```bash
  nvm use
  ```

### Setup

```bash
git clone https://github.com/natrenakres/focusy.git
cd focusy
npm install
```

Create a `.env` file at the repo root (for Pomodoro/break durations and working-hour defaults):

```bash
VITE_POMODORO_TIME_SEC=25
VITE_SHORT_BREAK_TIME_SEC=5
VITE_LONG_BREAK_TIME_SEC=15

VITE_WEEKLY_HOURS=40
VITE_DAILY_HOURS=8
VITE_LUNCH_BREAK=30
```

### Commands

```bash
npm run dev      # Dev server — http://localhost:3000
npm run build    # Type-check (vue-tsc -b) then build to dist/
npm run preview  # Serve the production build locally
```

> Note: there is no lint or test script. Type safety is enforced by `vue-tsc` during `npm run build` under strict TypeScript (including `noUnusedLocals`/`noUnusedParameters` — unused code fails the build). Run it after making changes to verify.

## Project Structure

```
src/
├── components/ui/   # shadcn-vue UI primitives
├── features/        # feature composables, e.g. usePomodoro
├── stores/          # localStorage-backed composable "stores" (no Pinia)
└── ...
project/docs/         # product vision, scope, PRDs, flows (mostly in Turkish)
```

See [CLAUDE.md](CLAUDE.md) for details on architectural decisions and store conventions.

## Contributing

Focusy is an open-source project and contributions are welcome — bug fixes, new features, documentation, or translations.

1. Fork the repo and clone it.
2. Create a branch: `git checkout -b feat/short-description` (or `fix/...`).
3. Make your changes. Follow the existing code style and the conventions defined in [CLAUDE.md](CLAUDE.md) (especially the store pattern and class composition with `cn()`).
4. Run `npm run build` before submitting to make sure there are no type errors.
5. Write a clear commit message describing the change (e.g. `fix: pomodoro timer stops in background`).
6. Open a pull request explaining what changed, why, and linking any related issue. For non-trivial UI changes, adding a screenshot/GIF speeds up review.

### Pre-contribution checklist

- [ ] `npm run build` passes without errors
- [ ] `useProjectsStore` normalizers (`normalizeProject`/`normalizeTask`) updated for any newly persisted fields (if applicable)
- [ ] No unnecessary abstraction/refactor added — change is scoped to the task
- [ ] No unused code/imports left behind

### Filing issues

- Bug reports: include reproduction steps, expected vs. actual behavior, and browser info.
- Feature requests: check the vision and scope docs under [`project/docs/`](project/docs/) first — V1 scope is deliberately narrow (see [01-scope.md](project/docs/01-scope.md)) — and note whether your proposal fits that philosophy.

### Code of conduct

We expect respectful, constructive, and inclusive communication from everyone. Harassment or disrespectful behavior will not be tolerated.

## License

This project is licensed under the [GNU Affero General Public License v3.0](LICENSE).
