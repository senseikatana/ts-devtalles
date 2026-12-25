# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.2] - 2026-12-25

Highlights: feat: define Primitivos type and update primitivos structure in 02-primitivos.ts, plus 10 more changes.

- 🚀 feat: define Primitivos type and update primitivos structure in 02-primitivos.ts `cbcea47`
  - `src/01-tipos/02-primitivos.ts`
  - `src/main.ts`
  - `src/types/primitivos.ts`
- 💄 style: cyberpunk neon redesign with mono/display typography `9b8aac9`
  - `index.html`
  - `src/style.css`
- ♻️ refactor: simplify Logger to (data, type) and reorganize lessons `0e5b304`
  - `src/01-tipos/01-inferencia.ts`
  - `src/01-tipos/02-primitivos.ts`
  - `src/03-tipos-basicos/01-inferencia.ts`
  - `src/core/logger.service.ts`
  - `src/course.ts`
  - `src/main.ts`
  - `tests/logger.service.test.ts`
- ♻️ refactor: use main.ts as barrel entry point `e606839`
  - `src/03-tipos-basicos/01-inferencia.ts`
  - `src/main.ts`
- 🚀 feat: simplify Logger API and render lesson code dynamically `5204c48`
  - `index.html`
  - `src/03-tipos-basicos/01-inferencia.ts`
  - `src/core/logger.service.ts`
  - `src/course.ts`
  - `src/main.ts`
  - `src/render-course.ts`
  - `src/style.css`
  - `tests/logger.service.test.ts`
- 💄 style: move theme switcher to floating action button `5ceff19`
  - `index.html`
- 🚀 feat: add course TOC, accordions and light/dark theme `b4156ef`
  - `index.html`
  - `src/03-tipos-basicos/01-inferencia.ts`
  - `src/main.ts`
  - `src/style.css`
  - `src/theme.ts`
- 🚀 feat: add singleton logger and route site logs `426342a`
  - `src/03-tipos-basicos/01-inferencia.ts`
  - `src/core/logger.service.ts`
  - `src/main.ts`
  - `tests/logger.service.test.ts`
- 💄 style: redesign course landing page `3d7c921`
  - `index.html`
  - `src/style.css`
- 🧹 chore: fix scripts and configure tailwindcss `6fd2dbc`
  - `.gitignore`
  - `.husky/pre-commit`
  - `.husky/pre-push`
  - `bun.lock`
  - `index.html`
  - `package.json`
  - `src/main.ts`
  - `src/style.css`
  - `vite.config.ts`
- 🧹 chore: migrate lockfile to bun `519878a`
  - `bun.lock`
  - `nub.lock`
  - `package-lock.json`
  - `package.json`

## [0.1.1] - 2026-12-25

Maintenance release with 2 changes.

- 🔹 ]7;file://localhost/home/senseikatana/Projects/cursos/ts-devtalles]7;file://localhost/home/senseikatana/Projects/cursos/ts-devtalles]7;file://localhost/home/senseikatana/Projects/cursos/ts-devtalles]7;file://localhost/home/senseikatana/Projects/cursos/ts-devtalles]7;file://localhost/home/senseikatana/Projects/cursos/ts-devtalleschore: add package lock `98a43c1`
  - `package-lock.json`
  - `package.json`
- 🧹 chore: scaffold TypeScript course project `aa07a30`
  - `.gitignore`
  - `LICENSE`
  - `README.md`
  - `index.html`
  - `nub.lock`
  - `package.json`
  - `public/favicon.svg`
  - `public/icons.svg`
  - `src/03-tipos-basicos/01-inferencia.ts`
  - `src/assets/hero.png`
  - `src/assets/typescript.svg`
  - `src/assets/vite.svg`
  - `src/main.ts`
  - `src/style.css`
  - `tsconfig.json`
  - `vite.config.ts`
