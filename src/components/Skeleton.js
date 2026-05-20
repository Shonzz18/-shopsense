import React from 'react';
import './Skeleton.css';

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-img skeleton-pulse" />
      <div className="skeleton-body">
        <div className="skeleton-line skeleton-pulse" style={{ width: '90%' }} />
        <div className="skeleton-line skeleton-pulse" style={{ width: '60%' }} />
        <div className="skeleton-footer">
          <div className="skeleton-line skeleton-pulse" style={{ width: '30%', height: 20 }} />
          <div className="skeleton-btn skeleton-pulse" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="products-grid">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
