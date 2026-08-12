<div align="center">

# ✦ BISMAY.EXE — Portfolio V6

**A cinematic, interaction-first developer portfolio.**  
Built with React 19, GSAP, Tailwind CSS v4, and a lot of attention to detail.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-bismay.vercel.app-black?style=flat-square&logo=vercel)](https://bismay-portfolio-v4.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=white)](https://gsap.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)

</div>

---

## Overview

**Portfolio V6** is a personal portfolio website for **Bismay Sundar Mahanta** — a Full Stack Developer & UI/UX Designer based in India. This is not your average template-based portfolio. Every section, animation, and interaction was designed and coded from scratch with a focus on:

- **Cinematic scroll experiences** with GSAP ScrollTrigger pinning
- **Layered parallax effects** across hero, contact, and skills sections
- **Botanical & editorial aesthetics** — cream tones, Japanese typography, and hand-picked textures
- **Zero-compromise performance** — optimized assets, `font-display: swap`, and GPU-friendly transforms

---

## ✦ Sections

| Section | Description |
|---|---|
| **Hero** | Full-screen parallax with layered botanical imagery, character asset, and GSAP entrance animation |
| **About** | Personal introduction with scroll-triggered reveal animations |
| **Skills** | Three skill groups with sticky headers and staggered card reveals |
| **Projects** | GSAP-pinned vertical scroll — cards alternate left/right at 60% width on desktop |
| **Experience** | Timeline-style experience cards with tag labels and numbered backgrounds |
| **Contact** | Glassmorphism form card over a blue panel, with Japanese typography and scroll-based parallax layers |
| **Footer** | Minimal footer with social links and copyright |

---

## Tech Stack

```
React 19          → UI framework
GSAP 3.15         → Animations, ScrollTrigger, scroll pinning, parallax
Tailwind CSS v4   → Utility-first styling with custom @theme tokens
Vite 8            → Build tool and dev server
```

### Custom Fonts

| Font | Usage |
|---|---|
| `Instrument Serif` | Headings, project titles, editorial type |
| `Inter` | Body copy, labels |
| `Space Mono` | Monospace labels, section numbers, metadata |
| `Hamiba` | Japanese decorative typography |
| `Osake` | Display / hero text |
| `Goatskin Brush` | Accent / decorative |

---

## Project Structure

```
src/
├── assets/           # Images, webp textures, character PNG
├── components/       # Shared UI components
├── data/
│   └── portfolio.js  # Single source of truth — INFO, PROJECTS, EXPERIENCE, SKILL_GROUPS
├── hooks/
│   └── useParallax.js
├── sections/
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Contact.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
├── index.css         # Tailwind v4 @theme tokens, @font-face declarations, base styles
└── App.jsx
```

---

## Getting Started

### Prerequisites

- Node.js `>= 18`
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Bismay-exe/portfolio-v6.git
cd portfolio-v6

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder, ready for deployment on Vercel, Netlify, or any static host.

---

## Customization

All site content lives in a **single data file**: [`src/data/portfolio.js`](./src/data/portfolio.js)

Update your info, projects, experience, and skills — the UI picks up the changes automatically.

```js
// src/data/portfolio.js

export const INFO = {
  name: 'Your Name',
  title: 'Your Title',
  email: 'you@example.com',
  github: 'https://github.com/you',
  // ...
}

export const PROJECTS = [
  {
    id: 'my-project',
    title: 'My Project',
    year: '2026',
    description: 'Short description of the project.',
    image: null,           // or import an image at the top of portfolio.js
    link: 'https://...',
    bg: '#5288c5',         // Card background color
    number: '01',
  },
  // ...
]
```

To add a project image, place it in `src/assets/` and map it in `Projects.jsx`:

```js
// src/sections/Projects.jsx
import myProjectImg from '../assets/my-project.png'

const LOCAL_IMAGES = {
  'my-project': myProjectImg,
}
```

---

## Key Techniques

### GSAP Pinned Scroll (Projects)
The projects section pins itself to the viewport and scrubs its inner content upward as the user scrolls — giving the feeling of "scrolling inside" a section before continuing down the page.

```js
gsap.to(container, {
  y: () => -getScrollAmount(),
  ease: 'none',
  scrollTrigger: {
    trigger: section,
    start: 'top top',
    end: () => `+=${getScrollAmount()}`,
    pin: true,
    scrub: 1,
    invalidateOnRefresh: true,
  },
})
```

### Layered Parallax (Hero, Contact)
Multiple image layers move at different speeds on mouse-move and scroll, creating a real sense of depth. Each layer has its own `duration`, `ease`, and parallax factor.

### Tailwind CSS v4 @theme Tokens
All custom fonts and color variables are defined directly in `index.css` using the new `@theme` block, which generates both CSS variables and Tailwind utility classes in one step.

```css
@theme {
  --font-instrument: 'Instrument Serif', serif;
  --font-space-mono: 'Space Mono', monospace;
  --font-hamiba: 'Hamiba', sans-serif;
}
```

---

## License

This project is open source under the [MIT License](./LICENSE).  
You're free to use it as inspiration — but please don't copy it wholesale and claim it as your own work.

---

<div align="center">

**Designed & built by [Bismay Sundar Mahanta](https://github.com/Bismay-exe)**  
*"Where design meets engineering."*

</div>
