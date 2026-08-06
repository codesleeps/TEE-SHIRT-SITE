import React, { useState } from 'react';
import { X, Search, SlidersHorizontal, ArrowRight, Eye } from 'lucide-react';

export default function SearchModal({ isOpen, onClose, products, onSelectProduct }) {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [maxPrice, setMaxPrice] = useState(120);

  const allSizes = ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const allCategories = ['All', 'Mens', 'Womens', 'Hoodies', 'Hats', 'Accessories'];
  const allColors = ['All', 'Washed Charcoal', 'Raw Cream', 'Midnight Black', 'Sage Olive', 'Natural Ecru'];

  const filtered = products.filter((p) => {
    // Text Query
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) ||
                         p.description.toLowerCase().includes(query.toLowerCase()) ||
                         p.category.toLowerCase().includes(query.toLowerCase());

    // Category
    const matchesCat = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();

    // Size
    const matchesSize = selectedSize === 'All' || p.sizes.includes(selectedSize);

    // Color
    const matchesColor = selectedColor === 'All' || p.colors.some(c => c.name.toLowerCase().includes(selectedColor.toLowerCase()));

    // Price
    const matchesPrice = p.price <= maxPrice;

    return matchesQuery && matchesCat && matchesSize && matchesColor && matchesPrice;
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '850px',
          maxHeight: '85vh',
          overflowY: 'auto',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-secondary)',
          padding: '2rem',
          position: 'relative'
        }}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}>
          <X size={20} />
        </button>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.25rem' }}>
          Search & Filter Catalog
        </h2>

        {/* Text Input Search Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-full)',
          padding: '0.6rem 1.25rem',
          marginBottom: '1.5rem'
        }}>
          <Search size={20} color="var(--text-muted)" style={{ marginRight: '0.6rem' }} />
          <input
            type="text"
            placeholder="Search by keyword, fit, fabric (e.g. 'heavyweight', 'hoodie', 'organic')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              outline: 'none',
              fontSize: '1rem',
              width: '100%'
            }}
          />
        </div>

        {/* Multi-Filter Controls */}
        <div style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem',
          marginBottom: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem'
        }}>
          {/* Category Filter */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              STYLE / CATEGORY
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ width: '100%', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)', padding: '0.4rem', borderRadius: 'var(--radius-sm)' }}
            >
              {allCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Size Filter */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              SIZE
            </label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              style={{ width: '100%', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)', padding: '0.4rem', borderRadius: 'var(--radius-sm)' }}
            >
              {allSizes.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Color Filter */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              COLOR
            </label>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              style={{ width: '100%', background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border-color)', padding: '0.4rem', borderRadius: 'var(--radius-sm)' }}
            >
              {allColors.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Price Range Slider Filter */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              MAX PRICE: <span style={{ color: 'var(--accent-cream)' }}>£{maxPrice}</span>
            </label>
            <input
              type="range"
              min="20"
              max="120"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent)' }}
            />
          </div>
        </div>

        {/* Search Results List */}
        <div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
            Found {filtered.length} matching products
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
            {filtered.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.8rem',
                  display: 'flex',
                  gap: '0.8rem',
                  alignItems: 'center',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  style={{ width: '56px', height: '64px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                />
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{product.name}</h4>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{product.category} • £{product.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
