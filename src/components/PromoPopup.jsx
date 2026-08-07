import React, { useState } from 'react';
import { X, Sparkles, Gift, Check, ArrowRight } from 'lucide-react';

export default function PromoPopup({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [email, setEmail] = useState('');
  const [claimed, setClaimed] = useState(false);

  const handleClaim = (e) => {
    e.preventDefault();
    if (email) {
      setClaimed(true);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '480px',
          width: '100%',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-secondary)',
          padding: '2.5rem',
          position: 'relative',
          textAlign: 'center',
          border: '1px solid var(--border-highlight)'
        }}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--text-muted)' }}>
          <X size={20} />
        </button>

        {!claimed ? (
          <div>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(224, 122, 95, 0.18)',
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto'
            }}>
              <Gift size={28} />
            </div>

            <span className="badge badge-accent" style={{ marginBottom: '0.6rem' }}>EXCLUSIVELY FOR NEW VISITORS</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Get 15% Off Your First Order</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
              Subscribe to the Plain OL Ts journal for early access to new limited drops & instant 15% promo code.
            </p>

            <form onSubmit={handleClaim} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  color: '#fff',
                  padding: '0.8rem 1.25rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  textAlign: 'center'
                }}
              />

              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '0.85rem' }}>
                Unlock 15% Discount <ArrowRight size={16} />
              </button>
            </form>

            <button onClick={onClose} style={{ marginTop: '1rem', fontSize: '0.78rem', color: 'var(--text-subtle)', textDecoration: 'underline' }}>
              No thanks, I'll pay full price
            </button>
          </div>
        ) : (
          <div style={{ padding: '1rem 0' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(129, 178, 154, 0.2)',
              color: 'var(--success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto'
            }}>
              <Check size={28} />
            </div>

            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Discount Code Unlocked!</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: '0.5rem 0 1.25rem 0' }}>
              Use coupon code below at checkout for 15% off:
            </p>

            <div style={{
              background: 'var(--bg-card)',
              border: '1px dashed var(--accent)',
              borderRadius: 'var(--radius-md)',
              padding: '0.8rem',
              fontSize: '1.4rem',
              fontWeight: 800,
              color: 'var(--accent-cream)',
              letterSpacing: '0.1em'
            }}>
              FIRST15
            </div>

            <button onClick={onClose} className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem', padding: '0.85rem' }}>
              Start Shopping Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
