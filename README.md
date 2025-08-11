<div align="center">

# Financify

Unified Productivity + Finance dashboard. Track tasks, time, expenses, budgets & goals in one holistic cockpit.

![Status](https://img.shields.io/badge/status-experimental-yellow) ![UI](https://img.shields.io/badge/UI-dark%20%2F%20light%20switchable-6366f1) ![Next.js](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-19-149eca)

</div>

## ✨ Core Idea

Professionals juggle fragmented tools for money and work. SyNap links financial signals with daily execution so you can:

- See net worth, spending & focus metrics together.
- Align tasks with budgeting & saving goals.
- Reduce tool switching and decision fatigue.

## 🧩 Current Preview (v0.1.0)

Implemented:

- Responsive shell with sidebar + mobile drawer.
- Dark / light theme (persists to localStorage, system preference fallback).
- Overview metrics, recent expenses list, tasks list, goals & budget progress mock widgets.
- Lightweight sparkline + bar micro‑charts (SVG / CSS only).

Planned next (not yet shipped):

- Persistent data layer (Supabase / SQLite).
- Task scheduling & time blocking.
- Automated expense import (CSV / Plaid integration placeholder).
- Smart budget recommendations.
- Insights engine (anomaly detection & goal forecasting).

## 🚀 Getting Started

Install deps:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Visit: http://localhost:3000

## 🎨 Theming

`ThemeProvider` stores preference under `synap-theme`. CSS variable system drives tokens for colors, radii, elevation & states. Extend by adding new variables in `globals.css` and referencing via `var(--token)`.

## 🧱 Tech Stack

- Next.js App Router (15)
- React 19
- Tailwind CSS v4
- Custom CSS variable design system

## 🧪 Testing Roadmap

To be added (Vitest + React Testing Library) once dynamic data flows exist.

## 📂 Structure

```
src/
	app/
	components/
		theme/
		ui/
```

## 🔐 Planned Security / Privacy

- Local-first caching layer.
- Encrypted secret handling for integrations.
- Minimal scope OAuth tokens.

## 🤝 Contributing

PRs welcome after initial data persistence milestone. Until then please open issues with ideas.

## 🗺️ Roadmap Snapshot

- [ ] Data persistence (expenses, tasks, goals)
- [ ] CRUD flows & forms
- [ ] Imports & sync
- [ ] Analytics & forecasting
- [ ] Notifications / reminders

## 📄 License

Proprietary (evaluation). Will evaluate OSS license later.

---

Crafted to reduce cognitive overhead & surface compounding progress.

— Team DuoDev
