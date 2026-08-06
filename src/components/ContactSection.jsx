import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, Instagram, Music2, Twitter, MapPin, Phone } from 'lucide-react';
import { sanitizeInput } from '../utils/sanitize';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: 'Order Inquiry', message: '' });

  const handleInputChange = (field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: sanitizeInput(value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="container" style={{ padding: '4rem 1.5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem auto' }}>
        <span className="badge badge-accent" style={{ marginBottom: '0.6rem' }}>GET IN TOUCH</span>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800 }}>We'd Love to Hear From You</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.4rem' }}>
          Have a question about sizing, custom wholesale orders, or your delivery? Reach out below.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
        {/* Left Side: Contact Information & Socials */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.8rem', background: 'rgba(224,122,95,0.15)', borderRadius: '50%', color: 'var(--accent)' }}>
              <Mail size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Email Support</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>support@plainolt.com</p>
              <span style={{ fontSize: '0.75rem', color: 'var(--success)' }}>Replies within 2 hours</span>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.8rem', background: 'rgba(129,178,154,0.15)', borderRadius: '50%', color: 'var(--success)' }}>
              <MapPin size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Studio & Flagship Store</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>48 Soho Square, London W1D 44UK</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem' }}>Follow Our Community</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}>
                <Instagram size={16} color="#e1306c" /> Instagram
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}>
                <Music2 size={16} color="#00f2fe" /> TikTok
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}>
                <Twitter size={16} color="#1da1f2" /> X (Twitter)
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Send Us a Message</h3>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>YOUR NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Taylor"
                  value={form.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  style={{ width: '100%', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>EMAIL ADDRESS</label>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={form.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  style={{ width: '100%', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>MESSAGE</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us how we can help..."
                  value={form.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  style={{ width: '100%', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none', resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '0.85rem' }}>
                <Send size={16} /> Send Message
              </button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <CheckCircle2 size={56} color="var(--success)" style={{ margin: '0 auto 1rem auto' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Message Received!</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Thanks for reaching out, <strong>{form.name}</strong>. Our support team will reply to <strong>{form.email}</strong> shortly.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary" style={{ marginTop: '1.5rem' }}>
                Send Another Message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
