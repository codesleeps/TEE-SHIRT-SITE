import React, { useState } from 'react';
import { X, Lock, ShieldCheck, CheckCircle2, CreditCard, ArrowLeft, Truck, Package } from 'lucide-react';
import { sanitizeInput } from '../utils/sanitize';

export default function CheckoutModal({ isOpen, onClose, totals, cartItems, onClearCart }) {
  if (!isOpen) return null;

  const [isGuest, setIsGuest] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderComplete, setOrderComplete] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: '4242 •••• •••• 4242',
    expDate: '12/28',
    cvv: '•••'
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: sanitizeInput(value)
    }));
  };

  const handleCompleteOrder = (e) => {
    e.preventDefault();
    setOrderComplete(true);
    onClearCart();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '750px',
          maxHeight: '90vh',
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

        {!orderComplete ? (
          <div>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Express Checkout</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <Lock size={13} style={{ display: 'inline', marginRight: '4px' }} /> Encrypted 256-Bit SSL Connection
                </p>
              </div>

              {/* Guest Checkout Toggle Pill */}
              <div style={{
                background: 'var(--bg-card)',
                padding: '0.3rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                gap: '0.3rem'
              }}>
                <button
                  onClick={() => setIsGuest(true)}
                  style={{
                    padding: '0.3rem 0.8rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    background: isGuest ? 'var(--text-main)' : 'none',
                    color: isGuest ? 'var(--bg-primary)' : 'var(--text-muted)'
                  }}
                >
                  Guest Checkout
                </button>
                <button
                  onClick={() => setIsGuest(false)}
                  style={{
                    padding: '0.3rem 0.8rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    background: !isGuest ? 'var(--text-main)' : 'none',
                    color: !isGuest ? 'var(--bg-primary)' : 'var(--text-muted)'
                  }}
                >
                  Sign In
                </button>
              </div>
            </div>

            <form onSubmit={handleCompleteOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Shipping Information */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--accent-cream)' }}>
                  1. Shipping Address
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    style={{ gridColumn: '1 / -1', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                  />
                  <input
                    type="text"
                    required
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    style={{ gridColumn: '1 / -1', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                  />
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Postal / ZIP Code"
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange('postalCode', e.target.value)}
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                  />
                </div>
              </div>

              {/* Payment Methods selector */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--accent-cream)' }}>
                  2. Select Payment Method
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem', marginBottom: '1rem' }}>
                  {[
                    { id: 'card', label: 'Credit Card (Visa / MC)', icon: '💳' },
                    { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                    { id: 'applepay', label: 'Apple / Google Pay', icon: '📱' }
                  ].map((pm) => (
                    <button
                      type="button"
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id)}
                      style={{
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        background: paymentMethod === pm.id ? 'rgba(224, 122, 95, 0.15)' : 'var(--bg-card)',
                        border: paymentMethod === pm.id ? '1px solid var(--accent)' : '1px solid var(--border-color)',
                        color: '#fff',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <span style={{ fontSize: '1.2rem' }}>{pm.icon}</span>
                      {pm.label}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '0.6rem' }}>
                    <input
                      type="text"
                      placeholder="Card Number"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                    />
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={formData.expDate}
                      onChange={(e) => setFormData({ ...formData, expDate: e.target.value })}
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      value={formData.cvv}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none' }}
                    />
                  </div>
                )}
              </div>

              {/* Order Total Breakdown */}
              <div style={{
                background: 'var(--bg-card)',
                padding: '1rem 1.2rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                justify: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Amount to Pay:</span>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-cream)' }}>
                    £{totals?.total ? totals.total.toFixed(2) : '0.00'}
                  </div>
                </div>

                <div style={{ fontSize: '0.75rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <ShieldCheck size={16} /> Guaranteed Delivery
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.05rem' }}
              >
                Pay & Place Order (£{totals?.total ? totals.total.toFixed(2) : '0.00'})
              </button>
            </form>
          </div>
        ) : (
          /* Order Confirmation View */
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <CheckCircle2 size={56} color="var(--success)" style={{ margin: '0 auto 1rem auto' }} />
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Order Confirmed!</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '0.5rem' }}>
              Thank you, <strong>{formData.firstName || 'Valued Customer'}</strong>! Order <strong>#POLT-2026-9841</strong> has been successfully placed.
            </p>

            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '1.5rem',
              margin: '1.5rem 0',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
              fontSize: '0.9rem',
              color: 'var(--text-muted)'
            }}>
              <p style={{ color: 'var(--text-main)', fontWeight: 700 }}>Order Summary & Delivery Details:</p>
              <p>📍 Shipping to: {formData.address || '123 Fashion Ave'}, {formData.city || 'New York'}</p>
              <p>📧 Confirmation email sent to: <strong style={{ color: '#fff' }}>{formData.email || 'customer@example.com'}</strong></p>
              <p>📦 Delivery Estimate: <strong style={{ color: 'var(--success)' }}>2-3 Business Days via Express Shipping</strong></p>
            </div>

            <button
              onClick={onClose}
              className="btn-primary"
              style={{ padding: '0.85rem 2rem' }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
