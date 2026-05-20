# ShopSense 🛍️

A modern, full-featured e-commerce frontend built with React.js and Tailwind-inspired custom CSS.

## Live Demo
[Add your deployed link here]

## Features

- 🔍 **Debounced Search** – real-time product search with performance optimization
- 🗂️ **Category Filtering** – filter by Electronics, Jewellery, Men's & Women's Fashion
- ↕️ **Sorting** – sort by price, rating, or name
- 🛒 **Cart Management** – add, remove, update quantity, persistent via localStorage
- ❤️ **Wishlist** – save favourite products
- 🌙 **Dark Mode** – full dark/light theme toggle with CSS variables
- 📱 **Responsive Design** – mobile-first, works on all screen sizes
- ⚡ **Skeleton Loading** – smooth loading states for better UX
- 🔔 **Toast Notifications** – feedback for user actions

## Tech Stack

- **React.js 18** – functional components, hooks
- **React Router DOM v6** – client-side routing
- **Context API + useReducer** – global state management (no Redux needed)
- **Custom CSS** – CSS variables, responsive grid, animations
- **Fake Store API** – https://fakestoreapi.com (free, no backend needed)
- **localStorage** – cart & wishlist persistence

## Getting Started

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/shopsense.git
cd shopsense

# Install
npm install

# Run
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/
│   ├── Navbar.js / .css
│   ├── ProductCard.js / .css
│   ├── Skeleton.js / .css
│   └── Toast.js / .css
├── context/
│   └── ShopContext.js       # Global state (cart, wishlist, theme)
├── hooks/
│   └── useProducts.js       # Custom hooks (debounce, API calls)
├── pages/
│   ├── Home.js / .css
│   ├── Products.js / .css
│   ├── ProductDetail.js / .css
│   ├── Cart.js / .css
│   └── Wishlist.js / .css
└── App.js
```

## Key Concepts Demonstrated

- **Custom Hooks** (`useDebounce`, `useProducts`, `useProduct`, `useCategories`)
- **Context API** with `useReducer` for scalable state management
- **localStorage** persistence across sessions
- **Debounced search** for performance
- **Lazy loading** images with `loading="lazy"`
- **React Router** dynamic routes (`/product/:id`)

## Deployment

```bash
npm run build
# Deploy the build/ folder to Netlify, Vercel, or GitHub Pages
```

---

Built by **Sonal** | Frontend Developer
