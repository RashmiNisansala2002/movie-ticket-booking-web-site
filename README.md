# 🎬 CineVault – React Cinema Website

A premium movie booking website built with React. Fully component-based, responsive, and production-ready.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Opens at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
cinevault/
├── public/
│   └── index.html              # HTML shell with Google Fonts
├── src/
│   ├── index.js                # React entry point
│   ├── index.css               # Global CSS variables & keyframes
│   ├── App.js                  # Root component — assembles all sections
│   ├── data.js                 # All movie/trailer/stats data
│   ├── hooks/
│   │   └── useReveal.js        # IntersectionObserver scroll-reveal hook
│   └── components/
│       ├── Navbar.jsx/.module.css        # Fixed nav with scroll effect + mobile menu
│       ├── Hero.jsx/.module.css          # Full-screen hero with auto-cycling slides
│       ├── StatsBar.jsx/.module.css      # Red stats strip
│       ├── SectionHeader.jsx/.module.css # Shared eyebrow + title + underline
│       ├── FeaturedMovies.jsx/.module.css # 6-card movie grid
│       ├── NowShowing.jsx/.module.css    # Showtime booking cards
│       ├── Trailers.jsx/.module.css      # Interactive trailer browser
│       ├── ComingSoon.jsx/.module.css    # Horizontal scroll upcoming movies
│       ├── Experience.jsx/.module.css    # Split-layout features section
│       └── Footer.jsx/.module.css        # Multi-column footer
```

---

## ✨ Features

- **Auto-cycling Hero** — 3 slides with smooth fade transitions
- **Interactive Movie Cards** — hover reveals play button
- **Showtime Selector** — per-movie active time selection
- **Trailer Browser** — click sidebar items to swap featured trailer
- **Notify Me Toggle** — Coming Soon bell button with state
- **Scroll Reveal Animations** — sections animate in on scroll
- **Mobile Responsive** — hamburger menu + responsive grid layouts
- **CSS Modules** — scoped styles, no class conflicts

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--red` | `#e8152a` (primary CTA) |
| `--gold` | `#c9a84c` (accents/ratings) |
| `--dark` | `#0d0b08` (main bg) |
| `--font-display` | Playfair Display (italic headings) |
| `--font-accent` | Bebas Neue (labels/buttons) |
| `--font-body` | Cormorant Garamond (body text) |

---

## 🔧 Customisation

**Add a movie** — edit `src/data.js`, add to `FEATURED_MOVIES` or `NOW_SHOWING`.

**Change hero slides** — edit `HERO_SLIDES` in `src/data.js`.

**Swap colours** — change CSS variables in `src/index.css`.
