# HCI Research Portfolio

A fashion-forward portfolio website for an HCI researcher, built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Editorial design** — Light pink & butter yellow palette with fashion-magazine typography
- **Homepage** — Research overview, featured projects, and publication links
- **Project pages** — In-depth research details, findings, methods, and papers
- **About page** — Bio, CV download, detailed info, and news/updates feed

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

Edit `src/data/content.ts` to update:

- Your name, bio, and contact info
- Research projects and papers
- News items
- Social links

Replace `public/cv.md` with your actual CV (export as `public/cv.pdf` for the download button).

Add your photo on the About page by replacing the placeholder in `src/app/about/page.tsx`.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Google Fonts](https://fonts.google.com/) — Cormorant Garamond, Syne, IBM Plex Mono

## Deploy

Deploy easily on [Vercel](https://vercel.com):

```bash
npm run build
```
