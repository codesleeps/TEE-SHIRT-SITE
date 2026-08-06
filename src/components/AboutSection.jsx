import React from 'react';
import { Leaf, Award, Recycle, HeartHandshake, Sparkles } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="container" style={{ padding: '4rem 1.5rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
        <span className="badge badge-accent" style={{ marginBottom: '0.6rem' }}>OUR STORY & VALUES</span>
        <h2 style={{ fontSize: '2.4rem', fontWeight: 800 }}>
          Crafted to Outlast Seasons.
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '0.5rem' }}>
          Why we rejected thin fast-fashion tees to build a heavyweight 240 GSM organic benchmark.
        </p>
      </div>

      {/* Grid of Story Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        {/* Card 1: Why I Started */}
        <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-md)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(224, 122, 95, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', marginBottom: '1rem' }}>
            <Sparkles size={22} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.6rem' }}>Why I Started</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Tired of spending £80 on streetwear tees that shrank, warped, or lost collar structure after a single wash, I set out to source Portugal's finest 240 GSM combed ring-spun organic cotton.
          </p>
        </div>

        {/* Card 2: Mission Statement */}
        <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-md)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(129, 178, 154, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)', marginBottom: '1rem' }}>
            <Award size={22} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.6rem' }}>Mission Statement</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            To engineer timeless, unisex architectural wardrobe staples that marry ultra-durable heavyweight construction with effortless modern streetwear fits.
          </p>
        </div>

        {/* Card 3: Sustainability Efforts */}
        <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-md)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(212, 163, 115, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-gold)', marginBottom: '1rem' }}>
            <Leaf size={22} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.6rem' }}>Sustainability Efforts</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            100% GOTS-certified organic cotton, non-toxic eco dyes, zero single-use plastics in packaging, and carbon-neutral express shipping on every order.
          </p>
        </div>
      </div>

      {/* Values Counter Bar */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        textAlign: 'center'
      }}>
        <div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-cream)' }}>240 GSM</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Heavyweight Jersey Cotton</div>
        </div>
        <div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--success)' }}>0%</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Post-Wash Shrinkage Guarantee</div>
        </div>
        <div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-gold)' }}>100%</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Plastic-Free Compostable Mailers</div>
        </div>
      </div>
    </section>
  );
}
