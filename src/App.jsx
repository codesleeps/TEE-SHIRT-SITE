import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import SearchModal from './components/SearchModal';
import AccountModal from './components/AccountModal';
import AboutSection from './components/AboutSection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import SocialFeed from './components/SocialFeed';
import PromoPopup from './components/PromoPopup';
import Footer from './components/Footer';

import { PRODUCTS } from './data/products';

export default function App() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutTotals, setCheckoutTotals] = useState(null);
  const [promoOpen, setPromoOpen] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState([
    {
      product: PRODUCTS[0],
      selectedSize: 'L',
      selectedColor: 'Washed Charcoal',
      quantity: 1
    }
  ]);

  // Wishlist state
  const [wishlist, setWishlist] = useState(['tee-01']);

  // Dynamic SEO Title & Schema.org JSON-LD Manager
  useEffect(() => {
    if (selectedProduct) {
      document.title = `${selectedProduct.name} (£${selectedProduct.price}) | Plain OL Ts UK`;

      // Inject / Update Product JSON-LD Structured Data
      let scriptTag = document.getElementById('product-schema-jsonld');
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'product-schema-jsonld';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }

      const productSchema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": selectedProduct.name,
        "image": selectedProduct.images.map(img => `https://plainolts.uk${img}`),
        "description": selectedProduct.description,
        "sku": selectedProduct.sku,
        "gtin13": selectedProduct.gtin,
        "brand": {
          "@type": "Brand",
          "name": "Plain OL Ts"
        },
        "offers": {
          "@type": "Offer",
          "url": `https://plainolts.uk/#${selectedProduct.id}`,
          "priceCurrency": "GBP",
          "price": selectedProduct.price,
          "itemCondition": "https://schema.org/NewCondition",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "Organization",
            "name": "Plain OL Ts Apparel Co."
          }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": selectedProduct.rating,
          "reviewCount": selectedProduct.reviewCount
        }
      };

      scriptTag.text = JSON.stringify(productSchema);
    } else {
      // Remove product JSON-LD if modal closed
      const scriptTag = document.getElementById('product-schema-jsonld');
      if (scriptTag) scriptTag.remove();

      // Category / View Title Manager
      if (activeTab === 'All') {
        document.title = "PLAIN OL TS | Premium Organic Heavyweight T-Shirts & Streetwear UK";
      } else if (activeTab === 'About') {
        document.title = "Our Story & Sustainability Mission | Plain OL Ts UK";
      } else if (activeTab === 'Blog') {
        document.title = "Garment Care & Streetwear Style Journal | Plain OL Ts UK";
      } else if (activeTab === 'Contact') {
        document.title = "Contact Support & Studio | Plain OL Ts UK";
      } else {
        document.title = `${activeTab} Heavyweight Organic Collection | Plain OL Ts UK`;
      }
    }
  }, [activeTab, selectedProduct]);

  // Show promo popup on initial load after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPromo = sessionStorage.getItem('hasSeenPromo');
      if (!hasSeenPromo) {
        setPromoOpen(true);
        sessionStorage.setItem('hasSeenPromo', 'true');
      }
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Add to cart handler
  const handleAddToCart = (product, size, color) => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prev, { product, selectedSize: size, selectedColor: color, quantity: 1 }];
      }
    });
    setCartOpen(true);
  };

  // Quantity updates
  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems(prev => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  // Item removal
  const handleRemoveCartItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  // Toggle Wishlist
  const handleToggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      {/* Main Body Routing based on activeTab */}
      <main style={{ flex: 1 }}>
        {activeTab === 'About' ? (
          <AboutSection />
        ) : activeTab === 'Blog' ? (
          <BlogSection />
        ) : activeTab === 'Contact' ? (
          <ContactSection />
        ) : (
          <>
            {/* Show Hero on 'All' view */}
            {activeTab === 'All' && (
              <Hero
                onShopNow={() => {
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                setActiveTab={setActiveTab}
              />
            )}

            <div id="catalog-section">
              <ProductGrid
                products={PRODUCTS}
                activeCategory={activeTab}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onAddToCart={handleAddToCart}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
              />
            </div>

            <SocialFeed />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Modals & Slide-over Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onOpenCheckout={(totals) => {
          setCheckoutTotals(totals);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        totals={checkoutTotals}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        wishlist={wishlist}
        products={PRODUCTS}
        onAddToCart={handleAddToCart}
        onRemoveWishlist={(id) => handleToggleWishlist(id)}
      />

      <PromoPopup
        isOpen={promoOpen}
        onClose={() => setPromoOpen(false)}
      />
    </div>
  );
}
