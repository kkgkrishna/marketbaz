# 🛍️ MarketBaz – React + Tailwind CSS Marketplace

A full-featured marketing/bazaar marketplace built with **React 18** and **Tailwind CSS v3**.

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
marketbaz/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Responsive navbar with search
│   │   ├── Footer.jsx        # Full footer with links
│   │   ├── HeroSlider.jsx    # Auto-playing hero banner
│   │   └── ProductCard.jsx   # Reusable product card
│   ├── pages/
│   │   ├── HomePage.jsx      # Home with slider, categories, featured
│   │   ├── ListingPage.jsx   # All products with filters & search
│   │   ├── DetailPage.jsx    # Product detail with broker info
│   │   └── CategoriesPage.jsx# All categories with previews
│   ├── data.js               # Mock product/category/banner data
│   ├── App.jsx               # Main app with page routing
│   ├── index.js              # React entry point
│   └── index.css             # Tailwind directives + custom styles
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✨ Features

- **Home Page** – Hero slider with auto-play, category grid, featured products, stats bar, recently added, CTA banner
- **Product Listing** – Grid view, sidebar filters (category, price, location, condition), sort, search
- **Product Detail** – Image gallery with thumbnails, pricing, broker card with contact reveal, safety tips, related products
- **Categories Page** – Full grid with product previews per category
- **Navbar** – Sticky, responsive, mobile hamburger menu + mobile search
- **Footer** – Full links, social icons, contact info, newsletter CTA
- **Fully Responsive** – Mobile, tablet, and desktop

---

## 🎨 Tech Stack

- React 18
- Tailwind CSS v3
- Playfair Display + Plus Jakarta Sans (Google Fonts)
- No external component libraries – pure Tailwind utility classes
