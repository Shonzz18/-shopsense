import React from 'react';
import { useShop } from '../context/ShopContext';
import './Toast.css';

export default function Toast() {
  const { toast } = useShop();
  if (!toast) return null;
  return (
    <div className={`toast toast-${toast.type}`}>
      <span className="toast-icon">{toast.type === 'success' ? '✓' : '✕'}</span>
      {toast.msg}
    </div>
  );
}
