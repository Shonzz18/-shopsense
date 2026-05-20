import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useProduct, useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const { product, loading } = useProduct(id);
  const { products } = useProducts();
  const { addToCart, toggleWishlist, wishlist } = useShop();

  const inWishlist = wishlist.find(i => i.id === product?.id);

  const related = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  if (loading) {
    return (
      <div className="container detail-loading">
        <div className="detail-skeleton">
          <div className="sk-img skeleton-pulse" />
          <div className="sk-body">
            <div className="sk-line skeleton-pulse" style={{ width: '40%', height: 14 }} />
            <div className="sk-line skeleton-pulse" style={{ width: '90%', height: 28 }} />
            <div className="sk-line skeleton-pulse" style={{ width: '75%', height: 28 }} />
            <div className="sk-line skeleton-pulse" style={{ width: '20%', height: 36 }} />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const stars = Math.round(product.rating?.rate || 0);

  return (
    <main className="container detail-page">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span className="bc-current">{product.category}</span>
      </nav>

      <div className="detail-layout">
        {/* Image */}
        <div className="detail-img-wrap">
          <img src={product.image} alt={product.title} className="detail-img" />
        </div>

        {/* Info */}
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>

          <div className="detail-rating">
            <div className="stars">
              {[1,2,3,4,5].map(n => (
                <span key={n} className={n <= stars ? 'star filled' : 'star'}>★</span>
              ))}
            </div>
            <span className="rating-text">{product.rating?.rate} ({product.rating?.count} reviews)</span>
          </div>

          <div className="detail-price">${product.price.toFixed(2)}</div>

          <p className="detail-desc">{product.description}</p>

          <div className="detail-actions">
            <button className="btn-add-cart" onClick={() => addToCart(product)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              Add to Cart
            </button>
            <button
              className={`btn-wishlist ${inWishlist ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24"
                fill={inWishlist ? 'var(--danger)' : 'none'}
                stroke={inWishlist ? 'var(--danger)' : 'currentColor'}
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {inWishlist ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          <div className="detail-badges">
            <span className="detail-badge">✓ Free shipping over $50</span>
            <span className="detail-badge">↩ 30-day returns</span>
            <span className="detail-badge">🔒 Secure checkout</span>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="related-section">
          <h2 className="section-title">Related Products</h2>
          <div className="products-grid">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </main>
  );
}
