import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal } = useShop();

  if (cart.length === 0) {
    return (
      <main className="container cart-page">
        <h1 className="page-title">Your Cart</h1>
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started!</p>
          <Link to="/products" className="btn-primary mt">Browse Products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container cart-page">
      <div className="cart-header">
        <h1 className="page-title">Your Cart</h1>
        <button className="clear-cart-btn" onClick={clearCart}>Clear cart</button>
      </div>

      <div className="cart-layout">
        {/* Items */}
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-img">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="cart-item-info">
                <Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link>
                <div className="cart-item-category">{item.category}</div>
                <div className="cart-item-price">${item.price.toFixed(2)}</div>
              </div>
              <div className="cart-item-controls">
                <div className="qty-control">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <div className="cart-item-subtotal">${(item.price * item.qty).toFixed(2)}</div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)} aria-label="Remove">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h2 className="summary-title">Order Summary</h2>
          <div className="summary-rows">
            <div className="summary-row">
              <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-text">{cartTotal >= 50 ? 'Free 🎉' : `$5.99`}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${(cartTotal + (cartTotal >= 50 ? 0 : 5.99)).toFixed(2)}</span>
            </div>
          </div>
          {cartTotal < 50 && (
            <div className="free-shipping-notice">
              Add <strong>${(50 - cartTotal).toFixed(2)}</strong> more for free shipping!
            </div>
          )}
          <button className="checkout-btn">
            Proceed to Checkout →
          </button>
          <Link to="/products" className="continue-shopping">← Continue Shopping</Link>
        </div>
      </div>
    </main>
  );
}
