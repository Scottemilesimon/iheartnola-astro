# iHeart NOLA — Astro 4 Website

A full-featured blog website about New Orleans culture, food, music, and life — built with Astro 4, inspired by the [Starlog](https://astro.build/themes/details/starlog/) theme aesthetic, using vanilla CSS and vanilla JavaScript.

---

## ✨ Features

- **Astro 4 Content Collections** with Zod schema validation
- **12 rich Markdown blog posts** covering NOLA culture, food, music, neighborhoods
- **Paginated blog index** (`/blog/1`, `/blog/2`, …)
- **Categories** — index page + individual category pages with post counts
- **Tags** — tag cloud index + individual tag pages
- **About page** with live stats pulled from content collections
- **Light/Dark mode** toggle (persisted via `localStorage`)
- **Responsive mobile nav** with hamburger toggle
- **Reading progress bar** on post pages
- **Scroll-reveal animations** (IntersectionObserver, no library)
- **Back-to-top button**
- **Staggered card animations**
- **Vanilla CSS only** — no Tailwind, no SCSS, no frameworks
- **Vanilla JS only** — no React, no Vue, no Alpine
- **SEO** — canonical URLs, OG tags, meta descriptions
- **Accessibility** — skip link, ARIA labels, semantic HTML, focus styles

---

## 🗂 Project Structure

```
iheartnola/
├── public/
│   ├── favicon.svg
│   └── site.js              # All vanilla JS enhancements
├── src/
│   ├── content/
│   │   ├── config.ts        # Content collection schema
│   │   └── posts/           # 12 Markdown blog posts
│   ├── layouts/
│   │   ├── BaseLayout.astro # Header, footer, theme toggle
│   │   └── PostLayout.astro # Individual post wrapper
│   ├── components/
│   │   ├── PostCard.astro   # Card component (featured/default/compact)
│   │   └── Pagination.astro # Page navigation with ellipsis
│   ├── pages/
│   │   ├── index.astro      # Homepage with hero, featured posts, CTA
│   │   ├── about.astro      # About page
│   │   ├── blog/
│   │   │   ├── index.astro  # Redirects to /blog/1
│   │   │   └── [page].astro # Paginated blog listing
│   │   ├── posts/
│   │   │   └── [slug].astro # Individual post pages
│   │   ├── categories/
│   │   │   ├── index.astro  # All categories listing
│   │   │   └── [category].astro
│   │   └── tags/
│   │       ├── index.astro  # Tag cloud
│   │       └── [tag].astro  # Posts by tag
│   └── styles/
│       └── global.css       # Full vanilla CSS design system
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open `http://localhost:4321` in your browser.

---

## 📝 Adding Content

Add new Markdown files to `src/content/posts/`. Each post needs frontmatter:

```yaml
---
title: "Your Post Title"
description: "A short description for SEO and cards."
pubDate: "2024-05-01"
author: "iHeartnola"
category: "Food & Drink"       # Must match an existing category slug logic
tags: ["tag-one", "tag-two"]
featured: false                 # true = appears in Featured section on homepage
draft: false                    # true = excluded from all pages
image:                          # optional
  url: "https://example.com/image.jpg"
  alt: "Image description"
---

Your Markdown content here...
```

### Categories in use
- `Food & Drink`
- `Music`
- `Culture`
- `Events`
- `Neighborhoods`
- `Living Here`
- `Outdoors`
- `Sports & Culture`

---

## 🎨 Design

**Aesthetic**: NOLA Noir — a dark-first editorial magazine feel with Mardi Gras gold/purple/green accents.

**Fonts**:
- Display: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) (headings, titles)
- Body: [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) (prose)
- Mono: [DM Mono](https://fonts.google.com/specimen/DM+Mono) (labels, badges, nav)

**Colors** (CSS variables in `global.css`):
| Variable | Value (dark) | Role |
|---|---|---|
| `--gold` | `#d4a017` | Primary accent |
| `--purple` | `#7c3d96` | Tags accent |
| `--green` | `#2d7a4e` | Tertiary accent |
| `--bg` | `#0e0c0a` | Page background |
| `--text` | `#f0e8d8` | Primary text |

Switch light/dark mode by clicking the sun/moon icon in the header.

---

## 🔗 Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/blog` | → redirects to `/blog/1` |
| `/blog/[page]` | Paginated post list (6 per page) |
| `/posts/[slug]` | Individual post |
| `/categories` | All categories |
| `/categories/[slug]` | Posts in category |
| `/tags` | Tag cloud |
| `/tags/[tag]` | Posts by tag |
| `/about` | About page |

---

## 📦 Dependencies

Only one: `astro` (^4.16). No UI frameworks, no CSS preprocessors, no JS libraries.

---

*Made with ❤ for New Orleans*
