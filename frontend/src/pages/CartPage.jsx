import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trash2, ShieldCheck, ShoppingBag, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cartItems, totalPrice, updateCart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleQtyChange = async (productId, currentQty, delta, stock) => {
    const next = currentQty + delta;
    if (next >= 1 && next <= stock) await updateCart(productId, next);
  };

  return (
    <div className="bg-deep-black min-h-screen text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-12 pb-8 border-b border-gold/10">
          <div>
            <p className="section-label text-gold mb-2">Shopping Bag</p>
            <h1 className="font-serif text-4xl md:text-5xl text-white">Your Selection</h1>
          </div>
          <Link to="/products" className="hidden md:flex items-center gap-2 section-label text-white/40 hover:text-gold transition-colors">
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-12">

            {/* Cart items */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-6 p-6 bg-card-bg border border-gold/8 hover:border-gold/20 transition-all"
                  >
                    {/* Image */}
                    <Link to={`/products/${item.product.slug}`} className="w-24 h-24 bg-[#0D0D0D] border border-gold/10 flex-shrink-0 flex items-center justify-center p-3">
                      {item.product.main_image
                        ? <img src={item.product.main_image} alt={item.product.name} className="w-full h-full object-contain" />
                        : <ShoppingBag className="w-8 h-8 text-gold/20" />
                      }
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="section-label text-gold/50 mb-1">{item.product.brand}</p>
                      <Link to={`/products/${item.product.slug}`} className="font-serif text-lg text-white hover:text-gold transition-colors block mb-3 truncate">
                        {item.product.name}
                      </Link>

                      <div className="flex items-center justify-between">
                        {/* Qty controls */}
                        <div className="flex items-center border border-gold/15 bg-deep-black">
                          <button onClick={() => handleQtyChange(item.product.id, item.quantity, -1, item.product.stock)} className="px-3 py-2 text-white/40 hover:text-gold transition-colors">
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-serif text-white">{item.quantity}</span>
                          <button onClick={() => handleQtyChange(item.product.id, item.quantity, 1, item.product.stock)} className="px-3 py-2 text-white/40 hover:text-gold transition-colors">
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-5">
                          <p className="font-serif text-gold text-lg">${item.product.price}</p>
                          <button onClick={() => removeFromCart(item.product.id)} className="text-white/25 hover:text-red-400 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card-bg border border-gold/12 p-8 sticky top-28 relative">
                <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/30" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/30" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-gold/30" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-gold/30" />

                <h2 className="font-serif text-xl text-white mb-7 pb-5 border-b border-gold/10">Order Summary</h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-gold/10">
                  <div className="flex justify-between">
                    <span className="section-label text-white/40">Subtotal</span>
                    <span className="font-serif text-white">${totalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="section-label text-white/40">Shipping</span>
                    <span className="section-label text-gold/70">Complimentary</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8">
                  <span className="font-serif text-lg text-white">Total</span>
                  <span className="font-serif text-2xl text-gold">${totalPrice}</span>
                </div>

                <button onClick={() => navigate('/checkout')} className="btn-luxury-solid w-full">
                  Proceed to Checkout
                </button>

                <div className="flex items-center justify-center gap-2 mt-5">
                  <ShieldCheck className="w-4 h-4 text-gold/40" />
                  <span className="section-label text-white/25">Secure SSL Encrypted</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 border border-gold/20 rounded-full flex items-center justify-center mb-8">
              <ShoppingBag className="w-8 h-8 text-gold/30" />
            </div>
            <h2 className="font-serif text-3xl text-white mb-4">Your bag is empty</h2>
            <p className="text-white/35 text-sm max-w-sm mb-10">We invite you to discover our collection of prestigious timepieces.</p>
            <Link to="/products" className="btn-luxury-solid">Discover the Collection</Link>
          </div>
        )}
      </div>
    </div>
  );
}

