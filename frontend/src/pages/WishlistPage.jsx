import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, User, LogOut, ShoppingBag, X, Package } from 'lucide-react';
import { useAuth, getCookie } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function WishlistPage() {
  const { isAuthenticated, loading: authLoading, logout } = useAuth();
  const { addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) navigate('/login?redirect=wishlist');
  }, [isAuthenticated, authLoading]);

  const fetchWishlist = () => {
    setLoading(true);
    fetch('/api/wishlist/')
      .then(res => res.json())
      .then(data => { setWishlistItems(data.wishlist_items || []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { if (isAuthenticated) fetchWishlist(); }, [isAuthenticated]);

  const handleRemove = async (productId) => {
    try {
      const response = await fetch(`/api/wishlist/remove/${productId}/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': getCookie('csrftoken') || '' },
      });
      if (response.ok) {
        setWishlistItems(prev => prev.filter(item => item.product.id !== productId));
        triggerToast('Removed from your collection');
      }
    } catch {}
  };

  const handleAddCart = async (productId) => {
    const res = await addToCart(productId, 1);
    if (res.success) triggerToast('Added to your bag');
  };

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const handleLogout = async () => { await logout(); navigate('/'); };

  if (authLoading || loading) return (
    <div className="bg-deep-black min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border border-gold/20 border-t-gold rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="bg-deep-black min-h-screen text-white pt-28 pb-20 relative">

      {/* Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-8 right-8 z-50 border-l-4 border-gold bg-[#0D0D0D] px-6 py-4 shadow-2xl flex items-center gap-3 text-sm text-white"
          >
            <span className="text-gold">✓</span> {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="mb-12 pb-8 border-b border-gold/10">
          <p className="section-label text-gold mb-2">Client Portal</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">Saved Watches</h1>
        </div>

        <div className="grid lg:grid-cols-4 gap-10">

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card-bg border border-gold/10 sticky top-28">
              <nav className="flex flex-col">
                <Link to="/profile" className="flex items-center gap-3 px-5 py-4 border-b border-gold/5 section-label text-white/40 hover:text-gold hover:bg-white/2 transition-colors">
                  <User className="w-4 h-4" /> Personal Details
                </Link>
                <Link to="/wishlist" className="flex items-center gap-3 px-5 py-4 border-b border-gold/5 section-label text-gold border-l-2 border-l-gold bg-gold/5 transition-colors">
                  <Heart className="w-4 h-4" /> Saved Watches
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-3 px-5 py-4 section-label text-white/30 hover:text-red-400 transition-colors text-left">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* Wishlist Grid */}
          <div className="lg:col-span-3">
            <p className="section-label text-white/30 mb-8">{wishlistItems.length} saved {wishlistItems.length === 1 ? 'timepiece' : 'timepieces'}</p>

            {wishlistItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence>
                  {wishlistItems.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="group bg-card-bg border border-gold/8 hover:border-gold/30 transition-all duration-500 relative flex flex-col"
                    >
                      <button
                        onClick={() => handleRemove(item.product.id)}
                        className="absolute top-4 right-4 z-10 w-7 h-7 flex items-center justify-center text-white/25 hover:text-red-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <Link to={`/products/${item.product.slug}`} className="block p-6">
                        <div className="aspect-square bg-[#0D0D0D] flex items-center justify-center p-6 mb-5 overflow-hidden">
                          {item.product.main_image
                            ? <img src={item.product.main_image} alt={item.product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-600 filter drop-shadow-[0_10px_30px_rgba(201,168,76,0.1)]" />
                            : <div className="w-full h-full bg-white/5" />
                          }
                        </div>
                        <p className="section-label text-gold/40 mb-2">{item.product.brand}</p>
                        <h4 className="font-serif text-base text-white group-hover:text-gold transition-colors truncate mb-2">{item.product.name}</h4>
                        <p className="font-serif text-gold text-lg">${item.product.price}</p>
                      </Link>

                      <div className="p-5 pt-0 mt-auto">
                        <button onClick={() => handleAddCart(item.product.id)} className="btn-luxury-solid w-full flex items-center justify-center gap-2">
                          <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="border border-gold/10 bg-card-bg p-16 text-center relative">
                <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/25" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/25" />
                <Heart className="w-14 h-14 text-gold/20 mx-auto mb-6" />
                <h3 className="font-serif text-2xl text-white mb-3">No Saved Timepieces</h3>
                <p className="text-white/35 text-sm max-w-sm mx-auto mb-8">You haven't saved any timepieces to your collection yet.</p>
                <Link to="/products" className="btn-luxury-solid">Discover Collection</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

