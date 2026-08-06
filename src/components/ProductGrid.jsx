import React, { useState } from 'react';
import { Star, Heart, Eye, ShoppingBag, Sparkles, Filter } from 'lucide-react';

export default function ProductGrid({
  products,
  activeCategory,
  onSelectProduct,
  onAddToCart,
  wishlist,
  onToggleWishlist
}) {
  const [sortBy, setSortBy] = useState('featured');

  // Filter products by active category
  const filteredProducts = products.filter(p => {
    if (activeCategory === 'All' || !activeCategory) return true;
    return p.category.toLowerCase() === activeCategory.toLowerCase();
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured
  });

  return (
    <section className="container" style={{ padding: '2rem 1.5rem 4rem 1.5rem' }}>
      {/* Section Header & Filters */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>
            {activeCategory === 'All' ? 'Full Collection' : `${activeCategory} Collection`}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Showing {sortedProducts.length} items designed with luxury organic heavyweight cotton.
          </p>
        </div>

        {/* Sort Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Filter size={15} /> Sort by:
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              background: 'var(--bg-card)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-color)',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.88rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="featured">Featured & Trending</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Grid of Product Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '2rem'
      }}>
        {sortedProducts.map((product) => {
          const isWishlisted = wishlist.includes(product.id);

          return (
            <div
              key={product.id}
              className="glass-panel"
              style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'var(--transition)'
              }}
            >
              {/* Product Image Container */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '110%',
                  overflow: 'hidden',
                  background: '#121216',
                  cursor: 'pointer'
                }}
                onClick={() => onSelectProduct(product)}
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (product.images[1]) e.currentTarget.src = product.images[1];
                    e.currentTarget.style.transform = 'scale(1.06)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.src = product.images[0];
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />

                {/* Badge Tag */}
                {product.badge && (
                  <span
                    className="badge badge-accent"
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      zIndex: 2
                    }}
                  >
                    {product.badge}
                  </span>
                )}

                {/* Wishlist Button Overlay */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product.id);
                  }}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(4px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isWishlisted ? '#ef4444' : '#ffffff',
                    transition: 'var(--transition)',
                    zIndex: 2
                  }}
                  title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart size={18} fill={isWishlisted ? "#ef4444" : "none"} />
                </button>

                {/* Quick Inspect Hover Button */}
                <div style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '12px',
                  right: '12px',
                  display: 'flex',
                  gap: '0.5rem',
                  zIndex: 2
                }}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    style={{
                      flex: 1,
                      background: 'rgba(24, 24, 29, 0.85)',
                      backdropFilter: 'blur(8px)',
                      color: '#ffffff',
                      border: '1px solid var(--border-color)',
                      padding: '0.6rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.3rem',
                      transition: 'var(--transition)'
                    }}
                  >
                    <Eye size={14} /> Quick View
                  </button>
                </div>
              </div>

              {/* Product Info Card Footer */}
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-subtle)', fontWeight: 600, letterSpacing: '0.05em' }}>
                    {product.category}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: '#f59e0b' }}>
                    <Star size={14} fill="#f59e0b" />
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{product.rating}</span>
                    <span style={{ color: 'var(--text-subtle)' }}>({product.reviewCount})</span>
                  </div>
                </div>

                <h3
                  onClick={() => onSelectProduct(product)}
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    color: 'var(--text-main)'
                  }}
                >
                  {product.name}
                </h3>

                {/* Color Swatch Indicators */}
                <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.2rem' }}>
                  {product.colors.map((c, i) => (
                    <span
                      key={i}
                      title={c.name}
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: c.hex,
                        border: '1px solid rgba(255,255,255,0.3)',
                        display: 'inline-block'
                      }}
                    />
                  ))}
                </div>

                {/* Price and Add to Bag */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 'auto',
                  paddingTop: '0.8rem',
                  borderTop: '1px solid var(--border-color)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-cream)' }}>
                      £{product.price}
                    </span>
                    {product.originalPrice && (
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-subtle)', textDecoration: 'line-through' }}>
                        £{product.originalPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onAddToCart(product, product.sizes[0], product.colors[0].name)}
                    className="btn-primary"
                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
                    title="Add default size to bag"
                  >
                    <ShoppingBag size={14} /> Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
