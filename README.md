# AutoRide

> Your daily commute, completely on autopilot.

AutoRide compares Rapido, Uber & Ola then auto-books the cheapest ride for your scheduled commute. Launching in Indore first.

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
autoride/
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   └── page.tsx          # Home page (assembles sections)
├── components/
│   ├── Navbar.tsx / .module.css
│   ├── Hero.tsx / .module.css
│   ├── Problem.tsx / .module.css
│   ├── HowItWorks.tsx / .module.css
│   ├── AppDemo.tsx / .module.css   ← interactive (client component)
│   ├── Compare.tsx / .module.css   ← scroll-animated (client component)
│   ├── Pricing.tsx / .module.css
│   ├── Waitlist.tsx / .module.css  ← form with state (client component)
│   └── Footer.tsx / .module.css
├── styles/
│   └── globals.css       # CSS variables, resets, shared utilities
├── public/               # Static assets (favicon, OG image, etc.)
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deploys on push.

---

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **CSS Modules** (zero runtime, scoped styles)
- No external UI libraries
