import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Lock, Heart } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 1.5rem 2rem 1.5rem',
      marginTop: '3rem'
    }}>
      <div className="container">
        {/* Trust Badges Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '3rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <Truck size={24} color="var(--accent)" />
            <div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Express Worldwide Delivery</h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Free shipping on orders over £75</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <RotateCcw size={24} color="var(--success)" />
            <div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700 }}>30-Day Hassle-Free Returns</h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Pre-paid return labels included</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <Lock size={24} color="var(--accent-gold)" />
            <div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700 }}>256-Bit SSL Encrypted</h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Secure payment processing</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <ShieldCheck size={24} color="#60a5fa" />
            <div>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700 }}>Genuine Customer Reviews</h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>4.9/5 star average rating</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Brand Col */}
          <div style={{ gridColumn: 'span 2' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.8rem' }}>
              PLAIN <span style={{ color: 'var(--accent)' }}>OL</span> TS
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', maxWidth: '320px', lineHeight: 1.6 }}>
              Crafting architectural 240 GSM organic cotton streetwear apparel. Designed for permanence and zero-shrinkage.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', marginBottom: '1rem' }}>
              Collections
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <button onClick={() => setActiveTab('Mens')} style={{ textAlign: 'left', color: 'inherit' }}>Mens T-Shirts</button>
              <button onClick={() => setActiveTab('Womens')} style={{ textAlign: 'left', color: 'inherit' }}>Womens Crop & Heavy Tees</button>
              <button onClick={() => setActiveTab('Hoodies')} style={{ textAlign: 'left', color: 'inherit' }}>French Terry Hoodies</button>
              <button onClick={() => setActiveTab('Hats')} style={{ textAlign: 'left', color: 'inherit' }}>Vintage Caps & Hats</button>
              <button onClick={() => setActiveTab('Accessories')} style={{ textAlign: 'left', color: 'inherit' }}>Canvas Tote Bags</button>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-main)', marginBottom: '1rem' }}>
              Customer Care
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <button onClick={() => setActiveTab('Contact')} style={{ textAlign: 'left', color: 'inherit' }}>Contact Support</button>
              <button onClick={() => setActiveTab('About')} style={{ textAlign: 'left', color: 'inherit' }}>About Us & Sustainability</button>
              <button onClick={() => setActiveTab('Blog')} style={{ textAlign: 'left', color: 'inherit' }}>Garment Care Guide</button>
              <a href="#returns" onClick={(e) => { e.preventDefault(); alert("Clear 30-Day Returns Policy: Free returns within 30 days of purchase for unused garments with original tags intact."); }} style={{ textAlign: 'left', color: 'inherit' }}>Returns Policy</a>
              <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms & Conditions: All products are covered under our 100% Quality & Pre-shrunk Guarantee."); }} style={{ textAlign: 'left', color: 'inherit' }}>Terms & Conditions</a>
            </div>
          </div>
        </div>

        {/* Accepted Payment Methods & Copyright */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-color)',
          fontSize: '0.8rem',
          color: 'var(--text-subtle)'
        }}>
          <div>
            © 2026 PLAIN OL TS APPAREL CO. (WWW.PLAINOLTS.UK). ALL RIGHTS RESERVED.
          </div>

          {/* Payment Method Badges */}
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
            <span style={{ background: 'var(--bg-card)', padding: '0.3rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>VISA</span>
            <span style={{ background: 'var(--bg-card)', padding: '0.3rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>MASTERCARD</span>
            <span style={{ background: 'var(--bg-card)', padding: '0.3rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>PAYPAL</span>
            <span style={{ background: 'var(--bg-card)', padding: '0.3rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>APPLE PAY</span>
            <span style={{ background: 'var(--bg-card)', padding: '0.3rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>GOOGLE PAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
