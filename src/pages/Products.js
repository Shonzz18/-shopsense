import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { SkeletonGrid } from '../components/Skeleton';
import { useProducts, useDebounce } from '../hooks/useProducts';
import './Products.css';

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name A–Z' },
];

const CATEGORIES = ['all', 'electronics', 'jewelery', "men's clothing", "women's clothing"];

export default function Products({ search }) {
  const { products, loading } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState('default');
  const [localSearch, setLocalSearch] = useState('');
  const debouncedLocal = useDebounce(localSearch);

  const categoryParam = searchParams.get('category') || 'all';

  const setCategory = (cat) => {
    if (cat === 'all') setSearchParams({});
    else setSearchParams({ category: cat });
  };

  const filtered = useMemo(() => {
    let list = [...products];

    // Category filter
    if (categoryParam !== 'all') {
      list = list.filter(p => p.category === categoryParam);
    }

    // Search (global search bar or local)
    const q = (search || debouncedLocal).toLowerCase();
    if (q) {
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sort) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating':     list.sort((a, b) => b.rating.rate - a.rating.rate); break;
      case 'name':       list.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }

    return list;
  }, [products, categoryParam, search, debouncedLocal, sort]);

  return (
    <main className="container products-page">
      <div className="products-header">
        <h1 className="page-title">All Products</h1>
        <p className="products-count">{filtered.length} products</p>
      </div>

      <div className="products-layout">
        {/* Sidebar filters */}
        <aside className="filter-sidebar">
          <div className="filter-group">
            <h3 className="filter-label">Category</h3>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${categoryParam === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <h3 className="filter-label">Search</h3>
            <input
              type="text"
              placeholder="Filter products..."
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
              className="filter-search"
            />
          </div>
        </aside>

        {/* Main content */}
        <div className="products-main">
          <div className="products-toolbar">
            <div className="category-tabs">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`cat-tab ${categoryParam === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
            <select
              className="sort-select"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <SkeletonGrid count={8} />
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <h3>No products found</h3>
              <p>Try changing your filters or search term</p>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
