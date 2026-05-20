import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { SkeletonGrid } from '../components/Skeleton';
import { useProducts } from '../hooks/useProducts';
import './Home.css';

export default function Home({ search }) {
  const { products, loading } = useProducts();

  const featured = products
    .filter(p => p.rating?.rate >= 4.0)
    .slice(0, 8);

  const searched = search
    ? products.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  if (search) {
    return (
      <main className="container home-container">
        <div className="search-results-header">
          <h2>Results for "<span>{search}</span>"</h2>
          <p>{searched.length} product{searched.length !== 1 ? 's' : ''} found</p>
        </div>
        {searched.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try a different search term</p>
          </div>
        ) : (
          <div className="products-grid">
            {searched.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </main>
    );
  }

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <div className="hero-eyebrow">New Arrivals 2024</div>
            <h1 className="hero-title">
              Shop Smart.<br />
              <span>Live Better.</span>
            </h1>
            <p className="hero-desc">
              Discover thousands of products across electronics, fashion, jewellery and more — curated for quality and value.
            </p>
            <div className="hero-btns">
              <Link to="/products" className="btn-primary">Shop Now</Link>
              <Link to="/wishlist" className="btn-secondary">My Wishlist</Link>
            </div>
          </div>
          <div className="hero-graphic">
            <div className="hero-badge">4.8 ★</div>
            <div className="hero-circle c1"></div>
            <div className="hero-circle c2"></div>
            <div className="hero-circle c3"></div>
            <span className="hero-emoji">🛍️</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {[
            { name: "Electronics", emoji: "💻", path: "/products?category=electronics" },
            { name: "Jewellery", emoji: "💍", path: "/products?category=jewelery" },
            { name: "Men's Fashion", emoji: "👔", path: "/products?category=men's clothing" },
            { name: "Women's Fashion", emoji: "👗", path: "/products?category=women's clothing" },
          ].map(cat => (
            <Link to={cat.path} key={cat.name} className="category-card">
              <span className="category-emoji">{cat.emoji}</span>
              <span className="category-name">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container featured-section">
        <div className="section-header">
          <h2 className="section-title">Top Rated Products</h2>
          <Link to="/products" className="see-all">See all →</Link>
        </div>
        {loading ? (
          <SkeletonGrid count={8} />
        ) : (
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* Stats banner */}
      <section className="stats-banner">
        <div className="container stats-inner">
          {[
            { num: "500+", label: "Products" },
            { num: "4.8★", label: "Avg. Rating" },
            { num: "Free", label: "Shipping over $50" },
            { num: "24/7", label: "Support" },
          ].map(s => (
            <div className="stat-item" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
