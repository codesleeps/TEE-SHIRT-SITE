import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, User, Menu, X, ShieldCheck, Truck } from 'lucide-react';

export default function Header({
  activeTab,
  setActiveTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onOpenAccount
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { name: "All Products", id: "All" },
    { name: "Mens", id: "Mens" },
    { name: "Womens", id: "Womens" },
    { name: "Hoodies", id: "Hoodies" },
    { name: "Hats", id: "Hats" },
    { name: "Accessories", id: "Accessories" },
    { name: "About Us", id: "About" },
    { name: "Blog", id: "Blog" },
    { name: "Contact", id: "Contact" }
  ];

  return (
    <header className="sticky-header" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      {/* Top Announcement Bar */}
      <div style={{
        background: 'linear-gradient(90deg, #18181d 0%, #27272a 50%, #18181d 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '0.45rem 1rem',
        fontSize: '0.78rem',
        textAlign: 'center',
        color: '#a1a1aa',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        flexWrap: 'wrap',
        fontWeight: 500
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#f4f1de' }}>
          <Truck size={14} color="#e07a5f" /> Free Shipping over £75
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <ShieldCheck size={14} color="#81b29a" /> 100% Organic & Preshrunk
        </span>
        <span className="hide-mobile" style={{ color: '#d4a373' }}>
          Use code <strong>WELCOME10</strong> for 10% OFF
        </span>
      </div>

      {/* Main Navigation Bar */}
      <nav className="glass-panel main-nav-bar" style={{
        padding: '0.9rem 1.25rem',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <button
            onClick={() => setActiveTab('All')}
            style={{
              fontSize: '1.4rem',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            PLAIN <span style={{ color: 'var(--accent)', fontWeight: 800 }}>OL</span> TS
          </button>

          {/* Desktop Nav Links */}
          <div className="hide-mobile" style={{ display: 'flex', gap: '1.25rem', marginLeft: '1rem' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  color: activeTab === cat.id ? 'var(--text-main)' : 'var(--text-muted)',
                  fontSize: '0.9rem',
                  fontWeight: activeTab === cat.id ? 600 : 400,
                  borderBottom: activeTab === cat.id ? '2px solid var(--accent)' : '2px solid transparent',
                  paddingBottom: '0.2rem',
                  transition: 'var(--transition)'
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Action Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            title="Search products"
            style={{
              color: 'var(--text-main)',
              padding: '0.45rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition)'
            }}
          >
            <Search size={20} />
          </button>

          {/* Account Portal Trigger */}
          <button
            onClick={onOpenAccount}
            className="hide-mobile"
            title="User Account & Orders"
            style={{
              color: 'var(--text-main)',
              padding: '0.45rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <User size={20} />
          </button>

          {/* Wishlist Indicator */}
          <button
            onClick={onOpenAccount}
            className="hide-mobile"
            title="Wishlist"
            style={{
              position: 'relative',
              color: 'var(--text-main)',
              padding: '0.45rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span style={{
                position: 'absolute',
                top: 0,
                right: 0,
                background: 'var(--accent)',
                color: '#fff',
                fontSize: '0.7rem',
                fontWeight: 700,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="btn-primary header-bag-btn"
            style={{ padding: '0.55rem 0.9rem', fontSize: '0.85rem' }}
          >
            <ShoppingBag size={18} />
            <span className="hide-mobile">Bag</span>
            <span style={{
              background: 'rgba(0,0,0,0.2)',
              padding: '0.1rem 0.45rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem',
              fontWeight: 700
            }}>
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            className="show-mobile-only"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              color: 'var(--text-main)',
              padding: '0.45rem',
              borderRadius: 'var(--radius-sm)',
              background: mobileMenuOpen ? 'rgba(255,255,255,0.1)' : 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition)'
            }}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="glass-panel animate-fade-in" style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-highlight)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.4rem',
          background: 'rgba(18, 18, 22, 0.98)',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
            Navigation & Categories
          </div>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                setMobileMenuOpen(false);
              }}
              style={{
                textAlign: 'left',
                color: activeTab === cat.id ? 'var(--accent)' : 'var(--text-main)',
                fontSize: '1.05rem',
                fontWeight: activeTab === cat.id ? 700 : 500,
                padding: '0.65rem 0.8rem',
                borderRadius: 'var(--radius-md)',
                background: activeTab === cat.id ? 'rgba(224, 122, 95, 0.12)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'var(--transition)'
              }}
            >
              <span>{cat.name}</span>
              {activeTab === cat.id && <span style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>● Active</span>}
            </button>
          ))}

          {/* Quick Account & Wishlist Actions for Mobile Menu */}
          <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '0.75rem', paddingTop: '0.75rem', display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => { setAccountOpen(true); setMobileMenuOpen(false); }}
              style={{ flex: 1, padding: '0.65rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
            >
              <User size={16} /> Account
            </button>
            <button
              onClick={() => { setAccountOpen(true); setMobileMenuOpen(false); }}
              style={{ flex: 1, padding: '0.65rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
            >
              <Heart size={16} color="var(--accent)" /> Wishlist ({wishlistCount})
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
