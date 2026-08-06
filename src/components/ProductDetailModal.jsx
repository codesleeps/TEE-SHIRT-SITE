import React, { useState } from 'react';
import { X, Star, Truck, ShieldCheck, RefreshCw, ZoomIn, Check, Ruler, Info, ShoppingBag } from 'lucide-react';

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [activeTab, setActiveTab] = useState('description');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Zoom lens hover state
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%' });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${product.images[activeImageIndex]})`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', backgroundPosition: '0% 0%' });
  };

  const currentStock = product.stock ? (product.stock[selectedSize] ?? 5) : 5;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '1000px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 'var(--radius-lg)',
          position: 'relative',
          background: 'var(--bg-secondary)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2rem',
          padding: '2rem'
        }}
      >
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            color: 'var(--text-muted)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 20
          }}
        >
          <X size={20} />
        </button>

        {/* Left Column: Image Gallery & Zoom Lens */}
        <div>
          {/* Main Image with Zoom Lens */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              paddingTop: '110%',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              background: '#18181d',
              border: '1px solid var(--border-color)',
              cursor: 'crosshair'
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />

            {/* Hover Zoom Overlay Lens */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                backgroundSize: '220%',
                backgroundRepeat: 'no-repeat',
                borderRadius: 'var(--radius-md)',
                zIndex: 10,
                ...zoomStyle
              }}
            />

            <span style={{
              position: 'absolute',
              bottom: '12px',
              right: '12px',
              background: 'rgba(0,0,0,0.7)',
              color: '#fff',
              padding: '0.3rem 0.6rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.72rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              zIndex: 5
            }}>
              <ZoomIn size={12} /> Hover to zoom
            </span>
          </div>

          {/* Thumbnail Strip */}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', overflowX: 'auto' }}>
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  border: activeImageIndex === idx ? '2px solid var(--accent)' : '1px solid var(--border-color)',
                  opacity: activeImageIndex === idx ? 1 : 0.6,
                  transition: 'var(--transition)'
                }}
              >
                <img src={img} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Product Details & Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <span className="badge badge-accent">{product.category}</span>
              <span style={{ fontSize: '0.8rem', color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <Star size={14} fill="#f59e0b" /> {product.rating} ({product.reviewCount} customer reviews)
              </span>
            </div>

            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)' }}>
              {product.name}
            </h2>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-cream)' }}>
                £{product.price}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '0.9rem', color: 'var(--text-subtle)', textDecoration: 'line-through' }}>
                  £{product.originalPrice}
                </span>
              )}
              <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 600 }}>
                In Stock & Ready to Ship
              </span>
            </div>
          </div>

          {/* Color Selector */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
              COLOR: <span style={{ color: 'var(--text-main)' }}>{selectedColor}</span>
            </label>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => {
                    setSelectedColor(c.name);
                    if (c.imageIndex !== undefined) setActiveImageIndex(c.imageIndex);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: 'var(--radius-full)',
                    background: selectedColor === c.name ? 'rgba(224, 122, 95, 0.15)' : 'var(--bg-card)',
                    border: selectedColor === c.name ? '1px solid var(--accent)' : '1px solid var(--border-color)',
                    color: 'var(--text-main)',
                    fontSize: '0.82rem',
                    transition: 'var(--transition)'
                  }}
                >
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector + Size Guide */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                SELECT SIZE: <span style={{ color: 'var(--text-main)' }}>{selectedSize}</span>
              </label>

              <button
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--accent-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  textDecoration: 'underline'
                }}
              >
                <Ruler size={14} /> Size Guide
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {product.sizes.map((s) => {
                const stockQty = product.stock ? product.stock[s] : 5;
                const isOutOfStock = stockQty === 0;

                return (
                  <button
                    key={s}
                    disabled={isOutOfStock}
                    onClick={() => setSelectedSize(s)}
                    style={{
                      width: '48px',
                      height: '42px',
                      borderRadius: 'var(--radius-sm)',
                      background: selectedSize === s ? 'var(--text-main)' : 'var(--bg-card)',
                      color: selectedSize === s ? 'var(--bg-primary)' : isOutOfStock ? 'var(--text-subtle)' : 'var(--text-main)',
                      border: '1px solid var(--border-color)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      opacity: isOutOfStock ? 0.4 : 1,
                      cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                      position: 'relative',
                      transition: 'var(--transition)'
                    }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Stock Indicator */}
            <div style={{ marginTop: '0.6rem', fontSize: '0.8rem', color: currentStock <= 3 ? '#ef4444' : 'var(--success)', fontWeight: 500 }}>
              {currentStock <= 3 ? `⚡ Only ${currentStock} left in stock for size ${selectedSize}!` : `✓ Stock available (${currentStock} units)`}
            </div>
          </div>

          {/* Delivery & Guarantee Pills */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '0.8rem 1rem',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.8rem',
            fontSize: '0.8rem',
            color: 'var(--text-muted)'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Truck size={16} color="var(--accent)" /> Estimated Delivery: <strong style={{ color: 'var(--text-main)' }}>{product.deliveryEstimate}</strong>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} color="var(--success)" /> 30-Day Money-Back Guarantee
            </span>
          </div>

          {/* Add to Cart CTA */}
          <button
            id="add-to-cart-modal-btn"
            onClick={() => {
              onAddToCart(product, selectedSize, selectedColor);
              onClose();
            }}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1rem', marginTop: '0.5rem' }}
          >
            <ShoppingBag size={18} /> Add to Cart — £{product.price}
          </button>

          {/* Specifications Accordion Tabs */}
          <div style={{ marginTop: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              {['description', 'fabric', 'washing'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    color: activeTab === tab ? 'var(--accent)' : 'var(--text-muted)',
                    fontWeight: activeTab === tab ? 700 : 500,
                    fontSize: '0.85rem',
                    textTransform: 'capitalize',
                    paddingBottom: '0.3rem',
                    borderBottom: activeTab === tab ? '2px solid var(--accent)' : 'none'
                  }}
                >
                  {tab === 'description' ? 'Description' : tab === 'fabric' ? 'Fabric Details' : 'Washing & Care'}
                </button>
              ))}
            </div>

            <div style={{ padding: '0.8rem 0', fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              {activeTab === 'description' && (
                <p>{product.description}</p>
              )}

              {activeTab === 'fabric' && (
                <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {product.fabricDetails.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              )}

              {activeTab === 'washing' && (
                <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {product.washingInstructions.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Size Guide Pop-up Modal Layer */}
        {showSizeGuide && (
          <div className="modal-overlay" style={{ zIndex: 1100 }} onClick={() => setShowSizeGuide(false)}>
            <div className="glass-panel" onClick={(e) => e.stopPropagation()} style={{ padding: '2rem', borderRadius: 'var(--radius-md)', maxWidth: '500px', width: '100%', background: 'var(--bg-card)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Size Guide (Inches)</h3>
                <button onClick={() => setShowSizeGuide(false)} style={{ color: 'var(--text-muted)' }}><X size={18} /></button>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--accent-cream)' }}>
                    <th style={{ padding: '0.5rem' }}>Size</th>
                    <th style={{ padding: '0.5rem' }}>Chest</th>
                    <th style={{ padding: '0.5rem' }}>Length</th>
                    <th style={{ padding: '0.5rem' }}>Shoulder</th>
                  </tr>
                </thead>
                <tbody style={{ color: 'var(--text-muted)' }}>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><td style={{ padding: '0.5rem' }}>XS</td><td>36 - 38"</td><td>27.5"</td><td>18.0"</td></tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><td style={{ padding: '0.5rem' }}>S</td><td>38 - 40"</td><td>28.5"</td><td>19.0"</td></tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><td style={{ padding: '0.5rem' }}>M</td><td>40 - 42"</td><td>29.5"</td><td>20.0"</td></tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><td style={{ padding: '0.5rem' }}>L</td><td>42 - 44"</td><td>30.5"</td><td>21.0"</td></tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}><td style={{ padding: '0.5rem' }}>XL</td><td>44 - 46"</td><td>31.5"</td><td>22.0"</td></tr>
                </tbody>
              </table>
              <p style={{ marginTop: '1rem', fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                * All our tees are pre-shrunk organic cotton cut with a relaxed boxy fit. Order your normal size for an oversized look or size down for tailored fit.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
