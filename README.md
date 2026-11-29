# Deron Kao - Senior Software Engineer Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16.1.4-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC)](https://tailwindcss.com/)

A minimalist, single-page portfolio and CV for Deron Kao, Senior Software Engineer.

## Features

- **Next.js 16** (App Router), statically rendered
- **Dark / light mode** with next-themes
- **Export PDF**: a header button opens the print dialog with a plain, text-selectable CV layout
- **Offline support** via a service worker (pages network-first, build assets cache-first)
- **Subtle animations** with Framer Motion
- **Single source of truth**: all CV content lives in `src/data/portfolio.ts`

## Tech Stack

Next.js 16 · React 19 · TypeScript 5 · Tailwind CSS 4 · Framer Motion · Lucide React · next-themes · pnpm

## Quick Start

Prerequisites: Node.js 24 (see `.nvmrc`; run `nvm use`), pnpm.

```bash
git clone https://github.com/el2k6xjp6/CV.git
cd CV
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `pnpm dev` - start the development server
- `pnpm build` - build for production
- `pnpm start` - serve the production build
- `pnpm lint` - run ESLint

## Project Structure

```
app/
  globals.css          # theme tokens and print styles
  (en)/                # English layout + page  -> /
  zh/                  # Traditional Chinese layout + page -> /zh
  error.tsx, not-found.tsx
src/
  components/
    CvPage.tsx         # the page, rendered once per language
    RootShell.tsx      # <html>, fonts, theme provider (shared by both layouts)
    LanguageToggle.tsx # EN | 中 (plain links between / and /zh)
    CardParts.tsx      # shared card shell, tech tags, bullet list
    ExperienceCard.tsx
    ProjectCard.tsx
    ResumePrint.tsx    # plain layout used for Export PDF
    ExportPdfButton.tsx
    Section.tsx
    SkillsGrid.tsx
    NavLinks.tsx
    ThemeToggle.tsx
    PwaRegister.tsx
  data/
    portfolio.en.ts    # English CV content (source of truth)
    portfolio.zh.ts    # Traditional Chinese text, reuses tech names/links from en
    index.ts           # getPortfolio(lang)
  i18n/index.ts        # Lang type, UI strings, html lang / og locale
  lib/format.ts, lib/metadata.ts
  types/index.ts
public/
  manifest.json, sw.js, icons
```

## Updating the CV

Edit `src/data/portfolio.en.ts` (English) and `src/data/portfolio.zh.ts` (Traditional Chinese). The zh file reuses tech stacks, links and skill names from the English one and maps arrays by index, so keep the order of experiences, projects, skills and education in sync. UI labels live in `src/i18n/index.ts`. The page and the PDF export both read from these.

The site is static, so the language is chosen by route (`/` English, `/zh` Traditional Chinese) rather than a cookie.

## Deployment

The site is a static export (`output: "export"` in `next.config.ts`), so `pnpm build` writes everything to `out/`.

Cloudflare Pages build settings:

- **Framework preset**: None
- **Build command**: `pnpm build`
- **Build output directory**: `out`
- **Node version**: from `.nvmrc` (24)

Every push to `master` triggers a deploy.
