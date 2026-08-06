import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, Tag, Truck, ShieldCheck, Check } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout
}) {
  if (!isOpen) return null;

  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // percentage discount
  const [discountError, setDiscountError] = useState('');
  const [discountSuccess, setDiscountSuccess] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 75;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 7.95;
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyDiscount = (e) => {
    e.preventDefault();
    setDiscountError('');
    setDiscountSuccess('');

    const code = discountCode.trim().toUpperCase();
    if (code === 'WELCOME10' || code === 'FIRST15') {
      const pct = code === 'FIRST15' ? 15 : 10;
      setAppliedDiscount(pct);
      setDiscountSuccess(`Discount code '${code}' applied (${pct}% OFF)!`);
    } else if (code === 'FREESHIP') {
      setAppliedDiscount(5);
      setDiscountSuccess(`Free shipping bonus code applied!`);
    } else {
      setDiscountError('Invalid promo code. Try "WELCOME10" or "FIRST15"');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ justifyContent: 'flex-end', padding: 0 }}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          height: '100vh',
          background: 'var(--bg-secondary)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
          borderLeft: '1px solid var(--border-color)'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
            Your Bag ({cartItems.reduce((a, b) => a + b.quantity, 0)})
          </h3>

          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div style={{
          padding: '1rem 1.5rem',
          background: 'rgba(255,255,255,0.02)',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Truck size={14} color="var(--accent)" />
              {subtotal >= freeShippingThreshold ? (
                <strong style={{ color: 'var(--success)' }}>You unlocked FREE Shipping!</strong>
              ) : (
                `Add £${(freeShippingThreshold - subtotal).toFixed(2)} more for FREE Shipping`
              )}
            </span>
          </div>

          <div style={{ width: '100%', height: '6px', background: '#27272a', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #e07a5f 0%, #81b29a 100%)', transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* Cart Item List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Your shopping bag is empty</p>
              <p style={{ fontSize: '0.88rem', marginTop: '0.4rem' }}>Explore our heavy 240 GSM organic cotton tees</p>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--border-color)'
                }}
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  style={{
                    width: '76px',
                    height: '84px',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)'
                  }}
                />

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{item.product.name}</h4>
                      <button
                        onClick={() => onRemoveItem(idx)}
                        style={{ color: 'var(--text-subtle)', padding: '0.2rem' }}
                        title="Remove item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      Size: <strong style={{ color: '#fff' }}>{item.selectedSize}</strong> • Color: <strong style={{ color: '#fff' }}>{item.selectedColor}</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                    {/* Quantity controls */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--bg-card)'
                    }}>
                      <button
                        onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                        style={{ padding: '0.2rem 0.5rem', color: 'var(--text-muted)' }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ padding: '0 0.5rem', fontSize: '0.85rem', fontWeight: 700 }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                        style={{ padding: '0.2rem 0.5rem', color: 'var(--text-muted)' }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-cream)' }}>
                      £{(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid var(--border-color)',
            background: 'var(--bg-card)'
          }}>
            {/* Promo Code Input */}
            <form onSubmit={handleApplyDiscount} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-full)',
                  padding: '0.4rem 0.8rem'
                }}>
                  <Tag size={14} color="var(--text-muted)" style={{ marginRight: '0.4rem' }} />
                  <input
                    type="text"
                    placeholder="Discount code (e.g. WELCOME10)"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-main)',
                      outline: 'none',
                      fontSize: '0.82rem',
                      width: '100%'
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="btn-secondary"
                  style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', borderRadius: 'var(--radius-full)' }}
                >
                  Apply
                </button>
              </div>
              {discountError && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '0.3rem' }}>{discountError}</p>}
              {discountSuccess && <p style={{ fontSize: '0.75rem', color: 'var(--success)', marginTop: '0.3rem' }}>{discountSuccess}</p>}
            </form>

            {/* Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>£{subtotal.toFixed(2)}</span>
              </div>

              {appliedDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                  <span>Discount ({appliedDiscount}%)</span>
                  <span>-£{discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Estimated Shipping</span>
                <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>
                  {shippingCost === 0 ? <strong style={{ color: 'var(--success)' }}>FREE</strong> : `£${shippingCost.toFixed(2)}`}
                </span>
              </div>

              <div style={{
                display: 'flex',
                justify: 'space-between',
                fontSize: '1.15rem',
                fontWeight: 800,
                color: 'var(--text-main)',
                paddingTop: '0.6rem',
                borderTop: '1px solid var(--border-color)',
                marginTop: '0.2rem'
              }}>
                <span>Total</span>
                <span style={{ color: 'var(--accent-cream)' }}>£{total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                onClose();
                onOpenCheckout({ subtotal, discountAmount, shippingCost, total });
              }}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1rem' }}
            >
              Secure Checkout <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
