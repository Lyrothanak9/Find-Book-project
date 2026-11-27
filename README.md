# Find Books (FINDBOOK)

A responsive book discovery web application built with React, Vite, Tailwind CSS v4, and Framer Motion, powered by the Google Books API.

## Features

- **Book Search**: Search across titles, authors, and topics from the sticky navigation bar (`"Books"` default query on initial load, with `"bestsellers"` fallback on empty queries).
- **Interactive Hero Banner**: Animated hero section with floating particle effects and smooth scroll navigation to the catalog (`#hero`).
- **Book Catalog & Pagination**: Displays up to 35 results per query paginated at 12 items per page, including cover artwork (with SVG initials fallback), authors, star ratings, page count, format (`printType`), ratings count, category tags, and links to Google Books details.
- **Loading & Error Handling**: Skeleton loading cards, empty-state messaging, request cancellation via `AbortController`, and an interactive retry state on API errors.
- **Quick Explore Footer**: Footer quick links (`Trending`, `New Releases`, `Genres`, `Authors`) that trigger curated searches and scroll to results.

## Tech Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Framer Motion + custom CSS keyframes (`src/index.css`)
- **Icons**: Heroicons (`@heroicons/react`) & Lucide React (`lucide-react`)
- **Data Source**: Google Books Volumes API (`https://www.googleapis.com/books/v1/volumes`)
- **Linting**: ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Linting

```bash
npm run lint
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/
│   ├── Icon_web(2).png
│   ├── Icon_web.png
│   └── vite.svg
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   ├── book_image.png
    │   ├── boy.png
    │   └── react.svg
    └── components/
        ├── Banner.jsx
        ├── Card.jsx
        ├── FloatingParticle.jsx
        ├── Footer.jsx
        └── Navbar.jsx
```

## Notes

- The Google Books API request URL is configured in `src/components/Card.jsx`.
- On Windows PowerShell where script execution policies restrict `npm.ps1`, run commands using `npm.cmd` (e.g., `npm.cmd run build`).
