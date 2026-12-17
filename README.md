# Sankalp Freightways — Pan-India Road Logistics

![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/Framework-React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

A multi-view React + TypeScript web application for **Sankalp Freightways**, showcasing Pan-India road freight services (6ft–48ft fleet, 0–70 tons capacity) across all 28 states and districts.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (`class`-based dark mode)
- **Icons:** `lucide-react`
- **Map:** `@svg-maps/india` (state-by-state India SVG map with highway corridors)
- **Deployment:** Vercel (`vercel.json`)

## Features

- **6 Dedicated Views:** Home, About Us, Our Fleet, Industries We Serve, Our Network, and Contact Us (with hash sync and Back-bar navigation history).
- **Modular Home Page:** Implemented in `src/components/HomePage.tsx` with quick fleet preset selection, KPI strip, freight services, corporate feature grid, capability tabs, dispatch standards, and Pan-India highway map.
- **Interactive Sector & Fleet Booking:** Clicking fleet presets, industry cards, or footer links pre-fills the Contact quote form (`src/App.tsx`).
- **Light & Dark Themes:** Persistent theme toggle in the header (`localStorage`).

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build
```

## Deployment (Vercel)

Configured via `vercel.json` for Vite (`npm run build` → `dist/`). Pushing to `main` automatically triggers a Vercel production build.
