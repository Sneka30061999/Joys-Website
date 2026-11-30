# Joys Marbles & Granites – Website

React + TypeScript + Tailwind CSS v4 + AOS (Vite).

    npm install
    npm run dev      # local
    npm run build    # production build -> dist/

Theme (src/index.css): mist #e5e7eb · gold #735a37 · cream #fcf9f3.

## Replace before launch
- src/config.ts – phone, WhatsApp number, email, address, hours, map embed, social links
- src/components/Logo.tsx – swap placeholder wordmark for the real logo (also public/favicon.svg)
- src/data/products.ts – product list (Kota/Kadapa/Quartz entries are placeholders)
- src/components/StoneSwatch.tsx – generated textures; replace with real stone photos
- src/data/content.ts – projects, clients, FAQs
- src/lib/utils.ts `submitEnquiry` – currently saves to localStorage (demo); POST to your backend/admin API
- Legal text in src/pages/Legal.tsx is a draft

Host with SPA fallback (all routes -> index.html).
