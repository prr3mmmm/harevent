# HarEvent — Event & Vendor Listing Homepage

A responsive, frontend-only event planning marketplace homepage for HarEvent, an original India-focused brand. The project uses sample vendor data and a placeholder login experience; it does not connect to a backend, API, database, payment gateway, or real authentication service.

## Features

- Responsive sticky navigation with mobile drawer and IntersectionObserver active-link highlighting
- Hero section with event, vendor category, and city filters
- Vendor categories and event category cards that apply filters and scroll to results
- Search results filtered by event type, category, and city together
- Vendor listing cards with category, location, ratings, starting price, and demo details
- Reusable customer/vendor login modal with email validation, Escape/backdrop close, focus trap, and body scroll lock
- How it works, why choose HarEvent, CTA banner, footer, and floating WhatsApp contact button
- Tailwind custom theme, Playfair Display + Poppins fonts, accessible focus styles, image alt text, lazy-loaded content images

## Tech stack

- React 18, Vite
- Tailwind CSS 3
- lucide-react
- Google Fonts: Playfair Display and Poppins

## Folder structure

```text
harevent/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── SearchFilter.jsx
    │   ├── VendorCategories.jsx
    │   ├── VendorResults.jsx
    │   ├── EventCategories.jsx
    │   ├── HowItWorks.jsx
    │   ├── WhyChoose.jsx
    │   ├── CTASection.jsx
    │   ├── Footer.jsx
    │   ├── LoginModal.jsx
    │   ├── WhatsAppButton.jsx
    │   ├── Logo.jsx
    │   └── SectionHeading.jsx
    └── data/
        ├── vendors.js
        ├── categories.js
        ├── events.js
        └── cities.js
```

## Setup

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). To verify a production build:

```bash
npm run build
npm run preview
```

## Deployment

### Vercel
1. Push the repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com).
3. Use **Build Command** `npm run build` and **Output Directory** `dist`.
4. Deploy. No environment variables are required.

### Netlify
1. Push the repository to GitHub and import it at [netlify.com](https://netlify.com), or deploy the folder manually.
2. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
3. Deploy. No environment variables are required.

## Screenshots

Add your screenshots here after running the app. Suggested filenames:

- **Desktop:** `screenshots/desktop.png`
- **Mobile:** `screenshots/mobile.png`

## Demo notes

- Login only validates the form locally and displays a demo-success message. It does not authenticate anyone.
- Vendor details are displayed using a simple demo alert; there is no booking flow.
- WhatsApp uses the requested placeholder number `91XXXXXXXXXX`. Replace it with a real number before publishing.
- Images are loaded from Unsplash. If a remote image is unavailable, its colored card background remains visible.
