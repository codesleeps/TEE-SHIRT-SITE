import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, RefreshCw, Feather } from 'lucide-react';

export default function Hero({ onShopNow, setActiveTab }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', padding: '3.5rem 0 2rem 0' }}>
      <div className="container">
        <div style={{
          position: 'relative',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          minHeight: '520px',
          display: 'flex',
          alignItems: 'center',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-lg)'
        }}>
          {/* Background Hero Banner Image */}
          <img
            src="/images/hero_banner.png"
            alt="Plain OL T Apparel Collection"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.55) contrast(1.1)'
            }}
          />

          {/* Gradient Overlay for Text Readability */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, rgba(10,10,12,0.92) 0%, rgba(10,10,12,0.65) 50%, rgba(10,10,12,0.2) 100%)'
          }} />

          {/* Hero Content Box */}
          <div style={{
            position: 'relative',
            zIndex: 10,
            maxWidth: '640px',
            padding: '3.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-accent" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Sparkles size={12} /> NEW SEASON DROP 2026
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
              fontWeight: 800,
              lineHeight: 1.08,
              color: '#ffffff'
            }}>
              HEAVYWEIGHT <br />
              <span style={{
                background: 'linear-gradient(90deg, #f4f1de 0%, #e07a5f 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>ESSENTIALS.</span>
            </h1>

            <p style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              fontWeight: 400,
              maxWidth: '520px'
            }}>
              Engineered with 240 GSM organic ring-spun cotton. Uncompromising boxy fits, double-needle rib collars, and zero shrinkage guaranteed.
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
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
            <div style={{
              display: 'flex',
              gap: '1.5rem',
              marginTop: '1.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              flexWrap: 'wrap'
            }}>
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
