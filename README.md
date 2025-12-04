# Svelte Assignment — Sanskrit Gita Page Recreation

This project is a Svelte-based recreation of the single webpage available at:

https://sanskrit.ie/gita.php

The goal of the assignment was to accurately rebuild the layout, styling, design elements, and interactivity of the original page using Svelte. This repository contains only the front-end recreation as requested. No backend or API integration is included.

---

## Project Setup

Clone the repository:

```bash
git clone https://github.com/SohamUser/sanskrit.ie-gita
cd sanskrit.ie-gita
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

To automatically open the app in a browser:

```bash
npm run dev -- --open
```

---

## Building for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Technologies Used

- Svelte (latest stable version)
- Vite (bundler)
- Vanilla CSS / Tailwind (if used)
- Responsive layout techniques (media queries, flexbox, grid)

---

## What This Project Includes

- Full recreation of the Sanskrit Gita page UI as visible on the live website.
- Typography, spacing, layout, colors, and component structure reproduced manually.
- All visible interactive UI behaviors (dropdowns, tabs, scrolling sections, etc.) reimplemented using Svelte.
- Fully responsive design matching the layout across desktop, tablet, and mobile.

---

## Project Structure (Simplified)

```
src/
├── routes/
│   └── +page.svelte         # Main recreated page
├── components/              # Reusable UI components
├── lib/
│
static/                      # Images or assets if extracted manually
svelte.config.js
vite.config.js
package.json
README.md
```

---

## Screenshots Comparison

Below are 5 sections showing **Original vs Recreated** UI side-by-side.

### Section 1
<p align="center">
  <img src="./screenshots/task-1-original.png" width="45%" />
  <img src="./screenshots/task-1-recreated.png" width="45%" />
</p>

### Section 2
<p align="center">
  <img src="./screenshots/task-2-original.png" width="45%" />
  <img src="./screenshots/task-2-recreated.png" width="45%" />
</p>

### Section 3
<p align="center">
  <img src="./screenshots/task-3-original.png" width="45%" />
  <img src="./screenshots/task-3-recreated.png" width="45%" />
</p>

### Section 4
<p align="center">
  <img src="./screenshots/task-4-original.png" width="45%" />
  <img src="./screenshots/task-4-recreated.png" width="45%" />
</p>

### Section 5
<p align="center">
  <img src="./screenshots/task-5-original.png" width="45%" />
  <img src="./screenshots/task-5-recreated.png" width="45%" />
</p>

---

## Running the Project

To preview the recreated UI locally:

```bash
npm run dev
```

To build and serve production output:

```bash
npm run build
npm run preview
```

