import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist } = useShop();

  return (
    <main className="container wishlist-page">
      <h1 className="page-title">
        My Wishlist
        {wishlist.length > 0 && <span className="wishlist-count">{wishlist.length}</span>}
      </h1>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">❤️</div>
          <h3>Your wishlist is empty</h3>
          <p>Save items you love by clicking the heart icon</p>
          <Link to="/products" className="btn-primary mt">Explore Products</Link>
        </div>
      ) : (
        <div className="products-grid">
          {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </main>
  );
}
