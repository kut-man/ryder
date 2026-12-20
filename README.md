# RYDER

Online women's clothing storefront built with React, TypeScript, Vite, Firebase Firestore, and Auth0.

Live demo: [kut-man.github.io/ryder](https://kut-man.github.io/ryder/)

## Features

- **Authentication**: Sign in / sign out with Auth0 and view user profile details.
- **Catalog & Search**: Browse collections, filter products by keyword, and view product details and recommendations.
- **Shopping Cart & Checkout**: Persistent per-user cart backed by Firestore, quantity controls, and checkout modal.
- **Admin Catalog Management**: Add, edit, and remove products in Firestore when signed in with the configured admin email.

## Tech Stack

- **Frontend**: React 19, TypeScript, React Router 7, React Hook Form, Zod, Lucide React
- **Build & Tooling**: Vite 8, ESLint 10, Prettier
- **Backend Services**: Firebase Firestore Lite, Auth0
- **CI/CD**: GitHub Actions (typecheck, lint, format check, build, and GitHub Pages deploy)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your Auth0 and Firebase values:
   ```bash
   cp .env.example .env
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — run TypeScript project build and Vite production bundle
- `npm run preview` — preview the production build locally
- `npm run typecheck` — run TypeScript type checking
- `npm run lint` — run ESLint
- `npm run format` / `npm run format:check` — format or check formatting with Prettier

## Deployment (GitHub Pages)

Deployment is handled by `.github/workflows/deploy.yml` using GitHub Actions Pages:

1. In GitHub **Settings -> Pages**, set **Source** to **GitHub Actions**.
2. In GitHub **Settings -> Secrets and variables -> Actions -> Variables**, add the `VITE_*` variables listed in `.env.example`.
3. Push to `main` (or trigger the workflow manually).
