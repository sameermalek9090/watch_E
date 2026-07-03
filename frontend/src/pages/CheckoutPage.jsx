import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ShieldCheck, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth, getCookie } from '../context/AuthContext';

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCartLocally } = useCart();
  const { isAuthenticated, loading: authLoading } = useAuth();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) navigate('/login?redirect=checkout');
  }, [isAuthenticated, authLoading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address || !city || !postalCode) { setErrorMsg('Please fill in all delivery details.'); return; }
    setProcessing(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/checkout/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': getCookie('csrftoken') || '' },
        body: JSON.stringify({ address, city, postal_code: postalCode }),
      });
      const data = await response.json();
      if (response.ok && data.status === 'success') {
        setSuccessMsg('Order placed successfully. Redirecting to your account...');
        clearCartLocally();
        setTimeout(() => navigate('/profile'), 2500);
      } else {
        setErrorMsg(data.error || 'Checkout failed.');
        setProcessing(false);
      }
    } catch {
      setErrorMsg('Connection error. Please try again.');
      setProcessing(false);
    }
  };

  if (authLoading) return (
    <div className="bg-deep-black min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border border-gold/20 border-t-gold rounded-full animate-spin" />
    </div>
  );

  if (cartItems.length === 0 && !successMsg) return (
    <div className="bg-deep-black min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-sm border border-gold/15 p-12 bg-card-bg">
        <p className="section-label text-gold mb-4">Empty Selection</p>
        <h2 className="font-serif text-2xl text-white mb-4">Your bag is empty</h2>
        <p className="text-white/40 text-sm mb-8">Please add timepieces before checking out.</p>
        <Link to="/products" className="btn-luxury-solid">Explore Watches</Link>
      </div>
    </div>
  );

  return (
    <div className="bg-deep-black min-h-screen text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="mb-12 pb-8 border-b border-gold/10">
          <p className="section-label text-gold mb-2">Secure Transaction</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">Complete Purchase</h1>
        </div>

        {errorMsg && (
          <div className="mb-6 border border-red-500/30 bg-red-500/5 px-5 py-4 text-sm text-red-400">
            {errorMsg}
          </div>
        )}

        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 border border-gold/30 bg-gold/5 px-5 py-4 text-sm text-gold text-center"
            >
              ✓ {successMsg}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-12">

          {/* Form sections */}
          <div className="lg:col-span-2 space-y-8">

            {/* Delivery */}
            <div className="bg-card-bg border border-gold/12 p-8 relative">
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/30" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/30" />
              <h2 className="font-serif text-xl text-white mb-6 pb-4 border-b border-gold/10 flex items-center gap-3">
                <span className="w-7 h-7 border border-gold/30 text-gold text-xs flex items-center justify-center font-mono">1</span>
                Delivery Details
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="section-label text-white/40 block mb-3">Street Address *</label>
                  <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required disabled={processing} className="input-gold" placeholder="123 Main Street" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="section-label text-white/40 block mb-3">City *</label>
                    <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required disabled={processing} className="input-gold" placeholder="City" />
                  </div>
                  <div>
                    <label className="section-label text-white/40 block mb-3">Postal Code *</label>
                    <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required disabled={processing} className="input-gold" placeholder="Postal code" />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-card-bg border border-gold/12 p-8 relative">
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/30" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/30" />
              <h2 className="font-serif text-xl text-white mb-6 pb-4 border-b border-gold/10 flex items-center gap-3">
                <span className="w-7 h-7 border border-white/15 text-white/40 text-xs flex items-center justify-center font-mono">2</span>
                Payment Method
              </h2>
              <div className="flex items-center gap-3 border border-gold/20 px-4 py-3 mb-6 bg-gold/3">
                <CreditCard className="w-4 h-4 text-gold/60" />
                <span className="section-label text-white/60">Credit Card</span>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="section-label text-white/40 block mb-3">Card Number</label>
                  <input type="text" placeholder="•••• •••• •••• ••••" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required disabled={processing} className="input-gold" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="section-label text-white/40 block mb-3">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" value={expiry} onChange={(e) => setExpiry(e.target.value)} required disabled={processing} className="input-gold" />
                  </div>
                  <div>
                    <label className="section-label text-white/40 block mb-3">CVC</label>
                    <input type="text" placeholder="•••" value={cvc} onChange={(e) => setCvc(e.target.value)} required disabled={processing} className="input-gold" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card-bg border border-gold/12 p-8 sticky top-28 relative">
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/30" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/30" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-gold/30" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-gold/30" />

              <h2 className="font-serif text-xl text-white mb-6 pb-4 border-b border-gold/10">Your Order</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-gold/10 max-h-56 overflow-y-auto pr-2">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-12 h-12 bg-deep-black border border-gold/10 flex-shrink-0 flex items-center justify-center p-1.5">
                      {item.product.main_image
                        ? <img src={item.product.main_image} alt={item.product.name} className="w-full h-full object-contain" />
                        : <div className="w-full h-full bg-white/5" />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white truncate">{item.product.name}</p>
                      <p className="section-label text-gold/40 mt-0.5">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-serif text-sm text-gold flex-shrink-0">${item.product.price}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="section-label text-white/40">Subtotal</span>
                  <span className="font-serif text-white">${totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="section-label text-white/40">Shipping</span>
                  <span className="section-label text-gold/70">Complimentary</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8 pt-4 border-t border-gold/10">
                <span className="font-serif text-lg text-white">Total</span>
                <span className="font-serif text-2xl text-gold">${totalPrice}</span>
              </div>

              <button type="submit" disabled={processing} className="btn-luxury-solid w-full disabled:opacity-40 disabled:cursor-not-allowed">
                {processing ? 'Processing...' : 'Confirm & Pay'}
              </button>

              <div className="flex items-center justify-center gap-2 mt-5">
                <Lock className="w-3.5 h-3.5 text-gold/30" />
                <span className="section-label text-white/20">AES-256 Secured</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

