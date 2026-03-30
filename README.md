# AMARA's NAIL SUPPLYS

A modern, production-ready e-commerce storefront for nail supplies. Built for nail techs who demand premium products and a seamless shopping experience.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** CSS Modules
- **Deployment:** Static export (`output: 'export'`)

## Prerequisites

- Node.js 18.x or later

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
```

This generates a fully static site in the `out/` folder, ready for deployment to any static host (Vercel, Netlify, GitHub Pages, etc.).

## Project Structure

```
amaras-nail-supplys/
├── app/
│   ├── layout.tsx          # Root layout with fonts, nav, footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # CSS reset, variables, base styles
│   ├── shop/               # Shop page
│   ├── product/[id]/       # Product detail pages
│   ├── contact/            # Contact/About page
│   └── not-found.tsx       # Custom 404 page
├── components/
│   ├── Navbar/
│   ├── Footer/
│   ├── Hero/
│   ├── ProductCard/
│   ├── ScrollReveal/
│   ├── ScrollToTop/
│   └── ...
├── lib/
│   └── products.ts         # Product data
├── hooks/
│   ├── useScrollReveal.ts
│   ├── useScrollPosition.ts
│   └── useWindowSize.ts
├── public/
└── next.config.ts
```

## Credits

- **Fonts:** Playfair Display and Inter via [Google Fonts](https://fonts.google.com/) (self-hosted via next/font)
- **Placeholder Images:** [Picsum Photos](https://picsum.photos/)

## License

Private project. All rights reserved.
