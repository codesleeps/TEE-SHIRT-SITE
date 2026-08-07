import React from 'react';
import { Instagram, Music2, Heart, MessageCircle } from 'lucide-react';

export default function SocialFeed() {
  const posts = [
    { id: 1, handle: "@marcus_streetwear", image: "./images/hero_banner.png", likes: "2.4k", comments: "184" },
    { id: 2, handle: "@elena_fits", image: "./images/tee_black.png", likes: "1.9k", comments: "92" },
    { id: 3, handle: "@sophie_minimal", image: "./images/tee_cream.png", likes: "3.1k", comments: "210" },
    { id: 4, handle: "@julian_vibes", image: "./images/hoodie_olive.png", likes: "4.8k", comments: "340" }
  ];

  return (
    <section className="container" style={{ padding: '3rem 1.5rem 5rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge badge-accent" style={{ marginBottom: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Instagram size={14} /> INSTAGRAM & TIKTOK FEEDS
        </span>
        <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Tagged #PlainOLT</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '0.3rem' }}>
          See how our global community styles their 240 GSM organic tees.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        {posts.map((p) => (
          <div
            key={p.id}
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              paddingTop: '110%',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)'
            }}
          >
            <img
              src={p.image}
              alt={p.handle}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {/* Hover overlay with handle & likes */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(0deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.4) 100%)',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              color: '#fff'
            }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Instagram size={14} /> {p.handle}
              </span>

              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', fontWeight: 600 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Heart size={14} fill="#ef4444" color="#ef4444" /> {p.likes}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MessageCircle size={14} /> {p.comments}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
