# The Archivist's Journal

A personal blog built with [Astro](https://astro.build), using content collections for posts, books, and notes.

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:4321)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

---

## Project structure

```
archivist-journal/
├── public/
│   ├── styles/
│   │   └── global.css          ← All design tokens & base styles
│   └── images/                 ← Static images (posts, books)
├── src/
│   ├── content/
│   │   ├── config.ts           ← Collection schemas (posts, books, notes)
│   │   ├── posts/              ← Essay & article .md files
│   │   ├── books/              ← Library review .md files
│   │   └── notes/              ← Short-form note .md files
│   ├── layouts/
│   │   ├── BaseLayout.astro    ← HTML shell, fonts, meta tags
│   │   └── ArticleLayout.astro ← Article page (drop cap, sidebar, comments)
│   ├── pages/
│   │   ├── index.astro         ← Homepage (all sections)
│   │   └── posts/
│   │       └── [slug].astro    ← Dynamic article route
│   └── components/
│       ├── ui/
│       │   ├── Nav.astro
│       │   ├── Footer.astro
│       │   └── PostCard.astro
│       └── sections/           ← (add homepage section components here)
├── astro.config.mjs
└── package.json
```

---

## Adding content

### New post

Create `src/content/posts/my-post-title.md`:

```markdown
---
title: "My Post Title"
description: "A one-sentence description for cards and SEO."
publishDate: 2024-12-01
author: "Your Name"
category: professional   # professional | growth | essay
tags: ["tag1", "tag2"]
featured: false
coverImage: "/images/posts/my-image.jpg"  # optional
draft: false
---

Your prose goes here...
```

### New book

Create `src/content/books/book-slug.md`:

```markdown
---
title: "Book Title"
author: "Author Name"
genre: "Strategy / Systems"
rating: 4
readDate: 2024-11-01
summary: "One-line description shown on the library card."
coverImage: "/images/books/cover.jpg"
featured: true
draft: false
---

Your review goes here...
```

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo at vercel.com for automatic deploys on every push.

---

## Fonts

The design uses three free Google Fonts:
- **Playfair Display** — display headings
- **Lora** — body text
- **Inter** — UI labels, navigation, metadata

They load via `<link>` in `BaseLayout.astro`.
