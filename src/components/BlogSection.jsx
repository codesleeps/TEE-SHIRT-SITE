import React, { useState } from 'react';
import { Clock, User, ArrowRight, X, BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';

export default function BlogSection() {
  const [activePost, setActivePost] = useState(null);

  return (
    <section className="container" style={{ padding: '4rem 1.5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem auto' }}>
        <span className="badge badge-accent" style={{ marginBottom: '0.6rem' }}>THE JOURNAL</span>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Apparel & Style Guides</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.4rem' }}>
          Deep dives into cotton science, streetwear silhouette styling, and garment care.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="glass-panel"
            style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
          >
            <img src={post.image} alt={post.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                <span className="badge badge-success">{post.category}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={13} /> {post.readTime}</span>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.4 }}>
                {post.title}
              </h3>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {post.excerpt}
              </p>

              <button
                onClick={() => setActivePost(post)}
                className="btn-secondary"
                style={{ marginTop: 'auto', padding: '0.5rem 1rem', fontSize: '0.82rem', width: 'fit-content' }}
              >
                Read Article <ArrowRight size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div className="modal-overlay" onClick={() => setActivePost(null)}>
          <div
            className="glass-panel animate-fade-in"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '720px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-secondary)',
              padding: '2.5rem',
              position: 'relative'
            }}
          >
            <button onClick={() => setActivePost(null)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}>
              <X size={20} />
            </button>

            <span className="badge badge-accent" style={{ marginBottom: '0.5rem' }}>{activePost.category}</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>{activePost.title}</h2>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
              <span>By {activePost.author}</span> • <span>{activePost.date}</span> • <span>{activePost.readTime}</span>
            </div>

            <img src={activePost.image} alt={activePost.title} style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }} />

            <div
              style={{ color: 'var(--text-main)', lineHeight: 1.8, fontSize: '0.95rem' }}
              dangerouslySetInnerHTML={{ __html: activePost.content }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
