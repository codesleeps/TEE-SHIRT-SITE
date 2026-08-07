import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, RefreshCw, Feather } from 'lucide-react';

export default function Hero({ onShopNow, setActiveTab }) {
  return (
    <div className="hero-wrapper">
      <div className="container">
        <div className="hero-card">
          {/* Background Hero Banner Image */}
          <img
            src="/images/hero_banner.png"
            alt="Plain OL T Apparel Collection"
            className="hero-bg-img"
          />

          {/* Gradient Overlay for Text Readability */}
          <div className="hero-overlay" />

          {/* Hero Content Box */}
          <div className="hero-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-accent" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Sparkles size={12} /> NEW SEASON DROP 2026
              </span>
            </div>

            <h1 className="hero-title">
              HEAVYWEIGHT <br />
              <span style={{
                background: 'linear-gradient(90deg, #f4f1de 0%, #e07a5f 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>ESSENTIALS.</span>
            </h1>

            <p className="hero-description">
              Engineered with 240 GSM organic ring-spun cotton. Uncompromising boxy fits, double-needle rib collars, and zero shrinkage guaranteed.
            </p>

            {/* Action Buttons */}
            <div className="hero-actions">
              <button
                id="hero-shop-now-btn"
                onClick={onShopNow}
                className="btn-primary"
                style={{ padding: '1rem 2rem', fontSize: '1rem' }}
              >
                Shop Now <ArrowRight size={18} />
              </button>

              <button
                onClick={() => setActiveTab('About')}
                className="btn-secondary"
                style={{ padding: '1rem 2rem', fontSize: '1rem' }}
              >
                Our Story & Mission
              </button>
            </div>

            {/* Micro Feature Badges */}
            <div className="hero-badges-row">
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Feather size={15} color="var(--accent-gold)" /> 240 GSM Organic Cotton
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <RefreshCw size={15} color="var(--success)" /> Pre-shrunk Fabric
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="#60a5fa" /> 30-Day Easy Returns
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
