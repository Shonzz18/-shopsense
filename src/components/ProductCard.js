import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const inWishlist = wishlist.find(i => i.id === product.id);

  const stars = Math.round(product.rating?.rate || 0);

  return (
    <div className="product-card">
      <div className="product-card-img-wrap">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.title} className="product-card-img" loading="lazy" />
        </Link>
        <button
          className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
        >
          <svg width="16" height="16" viewBox="0 0 24 24"
            fill={inWishlist ? 'var(--danger)' : 'none'}
            stroke={inWishlist ? 'var(--danger)' : 'currentColor'}
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <span className="product-category-pill">{product.category}</span>
      </div>

      <div className="product-card-body">
        <Link to={`/product/${product.id}`}>
          <h3 className="product-card-title">{product.title}</h3>
        </Link>

        <div className="product-card-meta">
          <div className="product-stars">
            {[1,2,3,4,5].map(n => (
              <span key={n} className={n <= stars ? 'star filled' : 'star'}>★</span>
            ))}
            <span className="product-rating-count">({product.rating?.count})</span>
          </div>
        </div>

        <div className="product-card-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button className="add-cart-btn" onClick={() => addToCart(product)}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
