import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, RefreshCw, Feather } from 'lucide-react';

export default function Hero({ onShopNow, setActiveTab }) {
  return (
    <div className="hero-wrapper">
      <div className="container">
        <div className="hero-card">
          {/* Background Hero Banner Image */}
          <img
            src="./images/hero_banner.png"
            alt="Plain OL Ts Apparel Collection"
            className="hero-bg-img"
          />

          {/* Gradient Overlay for Text Readability */}
          <div className="hero-overlay" />

          {/* Hero Content Box */}
          <div className="hero-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-accent" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Sparkles size={12} /> NEW SEASON DROP 2026
              </span>
            </div>

            <h1 className="hero-title">
              HEAVYWEIGHT <br className="hero-br-desktop" />
              <span className="hero-title-accent">ESSENTIALS.</span>
            </h1>

            <p className="hero-description">
              Engineered with 240 GSM organic ring-spun cotton. Uncompromising boxy fits, double-needle rib collars, and zero shrinkage guaranteed.
            </p>

            {/* Action Buttons */}
            <div className="hero-actions">
              <button
                id="hero-shop-now-btn"
                onClick={onShopNow}
                className="btn-primary hero-btn"
              >
                Shop Now <ArrowRight size={18} />
              </button>

              <button
                onClick={() => setActiveTab('About')}
                className="btn-secondary hero-btn"
              >
                Our Story & Mission
              </button>
            </div>

            {/* Micro Feature Badges */}
            <div className="hero-badges-row">
              <span className="hero-badge-item">
                <Feather size={15} color="var(--accent-gold)" /> 240 GSM Organic Cotton
              </span>
              <span className="hero-badge-item">
                <RefreshCw size={15} color="var(--success)" /> Pre-shrunk Fabric
              </span>
              <span className="hero-badge-item">
                <ShieldCheck size={15} color="#60a5fa" /> 30-Day Easy Returns
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
