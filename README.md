# Sheshadri S — Personal Portfolio

A responsive, accessible personal portfolio built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, and **GSAP**.

**Live Site:** https://portfolio-sheshadri.vercel.app

## Features

- **7 Sections**: Hero (typing role animation), About (studio portrait with interactive 3D tilt & halo animations), Skills, Filterable Projects with 3D tilt & detail modal, Education & Experience Timeline, Contact form (Formspree + `mailto:` fallback), and Footer.
- **6 Switchable Themes** (persisted in `localStorage`, defaulting to **Midnight Dark**):
  - **Midnight Dark** (deep navy & electric sky blue)
  - **Minimal Light** (crisp white & sapphire blue)
  - **Cyberpunk Neon** (neon cyan & magenta cyber grid)
  - **Anime Sunset** (blush-pink almond blossom trees & drifting petals)
  - **Space Galaxy** (multi-layer parallax starfield)
  - **Nature** (mountains, evergreen & deciduous trees, botanical plants & drifting leaves)
- **Theme-Matched Desktop Cursor**: Fire & embers, stars, hearts, cyber shards, sparkles, or botanical leaves (`pointer: fine` only, respects `prefers-reduced-motion`).
- **Centralized Content**: All bio, skills, projects, timeline entries, social links, and Formspree config live in `src/data/portfolioData.js`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Customization

- **Content & Links**: Edit `src/data/portfolioData.js`.
- **Profile Photo**: Replace `public/photo.jpg`.
- **Resume**: Replace `public/resume.pdf`.
- **Contact Form**: Create a free form at [formspree.io](https://formspree.io) and set `VITE_FORMSPREE_ID` in `.env` or `formspreeId` in `src/data/portfolioData.js`.
