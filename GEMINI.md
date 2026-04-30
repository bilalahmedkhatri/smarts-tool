# SmartTools Project Instructions

This project is a high-performance financial calculator suite built with Next.js 15 and Tailwind CSS. It is designed for SEO optimization and premium user experience.

## 🏗️ Project Overview

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS 4.0, Vanilla CSS
- **State Management:** React Context (e.g., `SettingsContext`)
- **Icons:** Lucide React
- **Animations:** Motion (Framer Motion), CSS Animations
- **Charts:** Recharts
- **Deployment:** Vercel

### Directory Structure

- `/app`: Main entry points, layouts, and route-specific metadata.
- `/components`: Shared UI components.
  - `/common`: Atomic components like buttons, inputs, and layouts.
- `/sections`: Feature-specific modules (e.g., `mortgage`, `salary-tax`).
- `/hooks`: Custom hooks for calculation logic and UI state.
- `/lib`: Utility functions and static content (JSON).
- `/public`: Static assets and SEO files (`robots.txt`, `sitemap.xml`).

## 🚀 Building and Running

- **Development:** `npm run dev`
- **Build:** `npm run build`
- **Production Start:** `npm run start`
- **Linting:** `npm run lint`
- **Clean Cache:** `npm run clean`

## 🛠️ Development Conventions

### General Rules

- **Framework Specifics:** Use Next.js App Router conventions.
- **Components:** Favor modularity and reusability. Place page-specific large components in `/sections`.
- **Styling:** Use Tailwind CSS utility classes. Maintain a clean, professional aesthetic with blue/indigo gradients for primary actions.
- **SEO:** Every page should have a `Metadata` export. Use semantic HTML (header, footer, main, section).
- **Calculations:** Keep complex financial logic in `/lib` or `/hooks` to keep components clean.
- **Navigation:** Update `NAV_LINKS` in `components/Header.tsx`, `components/Footer.tsx`, and `app/sitemap.ts` when adding new calculators.

### File Organization

- **CSS:** `/app/globals.css` for global styles.
- **JSON:** `/lib/data/` for content and static data.
- **Images:** `/public/` find directory or framework-specific.

### Code Style

- Use TypeScript for type safety.
- Prefer functional components and hooks.
- Comment outdated code/docs instead of deleting.

## 📝 Recent Updates

- **Navigation:** Upgraded Header and Footer with submenus for better categorization.
- **Global UI:** Added a root `loading.tsx` for visual feedback during transitions.
- **SEO:** Synchronized `sitemap.ts` with all current calculator routes.
