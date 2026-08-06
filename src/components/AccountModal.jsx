import React, { useState } from 'react';
import { X, Package, Heart, MapPin, RefreshCw, Truck, CheckCircle2, Clock, Trash2, ArrowRight } from 'lucide-react';

export default function AccountModal({ isOpen, onClose, wishlist, products, onAddToCart, onRemoveWishlist }) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('orders');

  // Mock order history with tracking
  const mockOrders = [
    {
      id: "POLT-2026-8831",
      date: "August 1, 2026",
      status: "In Transit",
      trackingNumber: "TRK-99482014-UK",
      estimatedDelivery: "August 8, 2026",
      items: [
        { name: "Architectural Heavyweight Tee", size: "L", color: "Washed Charcoal", price: 48, qty: 1 }
      ],
      total: 55.95
    },
    {
      id: "POLT-2026-5519",
      date: "June 14, 2026",
      status: "Delivered",
      trackingNumber: "TRK-44109283-US",
      estimatedDelivery: "June 18, 2026",
      items: [
        { name: "Heavyweight French Terry Hoodie", size: "M", color: "Sage Olive", price: 95, qty: 1 }
      ],
      total: 95.00
    }
  ];

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '850px',
          maxHeight: '88vh',
          overflowY: 'auto',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-secondary)',
          padding: '2.5rem',
          position: 'relative'
        }}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--text-muted)' }}>
          <X size={20} />
        </button>

        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Customer Account Dashboard
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Manage your active orders, track shipments, view saved wishlist items & addresses.
        </p>

        {/* Dashboard Nav Tabs */}
        <div style={{ display: 'flex', gap: '0.8rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.6rem', marginBottom: '1.5rem' }}>
          {[
            { id: 'orders', label: 'Order History & Tracking', icon: Package },
            { id: 'wishlist', label: `Saved Wishlist (${wishlistedProducts.length})`, icon: Heart },
            { id: 'addresses', label: 'Saved Addresses', icon: MapPin }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  background: activeTab === tab.id ? 'var(--text-main)' : 'var(--bg-card)',
                  color: activeTab === tab.id ? 'var(--bg-primary)' : 'var(--text-muted)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  transition: 'var(--transition)'
                }}
              >
                <Icon size={15} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: ORDERS & TRACKING */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {mockOrders.map((order) => (
              <div
                key={order.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem', flexWrap: 'wrap' }}>
                  <div>
                    <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-cream)' }}>{order.id}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginLeft: '0.6rem' }}>Placed on {order.date}</span>
                  </div>

                  <span className={`badge ${order.status === 'Delivered' ? 'badge-success' : 'badge-accent'}`}>
                    {order.status === 'In Transit' ? '🚚 In Transit' : '✓ Delivered'}
                  </span>
                </div>

                {/* Progress Status Bar */}
                {order.status === 'In Transit' && (
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.8rem', borderRadius: 'var(--radius-sm)', marginBottom: '0.8rem', fontSize: '0.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>
                      <span>Tracking ID: <strong>{order.trackingNumber}</strong></span>
                      <span>Estimated Arrival: <strong style={{ color: 'var(--success)' }}>{order.estimatedDelivery}</strong></span>
                    </div>
                    <div style={{ width: '100%', height: '5px', background: '#27272a', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: '65%', height: '100%', background: 'var(--accent)' }} />
                    </div>
                  </div>
                )}

                {/* Items */}
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.88rem', padding: '0.4rem 0' }}>
                    <div>
                      <strong>{item.name}</strong> (Size: {item.size}, Color: {item.color})
                    </div>
                    <div style={{ fontWeight: 700 }}>£{item.price.toFixed(2)}</div>
                  </div>
                ))}

                {/* Easy Reorder Button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.8rem', paddingTop: '0.8rem', borderTop: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Order Total: <strong>£{order.total.toFixed(2)}</strong></span>
                  <button
                    onClick={() => {
                      const p = products.find(prod => prod.name === order.items[0].name) || products[0];
                      onAddToCart(p, order.items[0].size, order.items[0].color);
                    }}
                    className="btn-secondary"
                    style={{ padding: '0.35rem 0.85rem', fontSize: '0.78rem' }}
                  >
                    <RefreshCw size={12} /> Easy Reorder
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: WISHLIST */}
        {activeTab === 'wishlist' && (
          <div>
            {wishlistedProducts.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No items saved to your wishlist yet.</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
                {wishlistedProducts.map((p) => (
                  <div key={p.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.8rem', position: 'relative' }}>
                    <img src={p.images[0]} alt={p.name} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '0.5rem' }}>{p.name}</h4>
                    <div style={{ fontSize: '0.85rem', color: 'var(--accent-cream)', fontWeight: 800 }}>£{p.price}</div>

                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem' }}>
                      <button
                        onClick={() => onAddToCart(p, p.sizes[0], p.colors[0].name)}
                        className="btn-primary"
                        style={{ flex: 1, padding: '0.4rem', fontSize: '0.75rem', justifyContent: 'center' }}
                      >
                        Add to Bag
                      </button>
                      <button
                        onClick={() => onRemoveWishlist(p.id)}
                        style={{ color: '#ef4444', padding: '0.4rem' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SAVED ADDRESSES */}
        {activeTab === 'addresses' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
              <span className="badge badge-success" style={{ marginBottom: '0.4rem' }}>Default Shipping Address</span>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>Alex Taylor</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>742 Evergreen Terrace, Apt 4B<br />New York, NY 10001<br />United States</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
