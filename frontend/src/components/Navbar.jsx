import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, X, Menu, Heart, LogOut, ShieldAlert, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { cartItems, totalPrice, cartItemCount, cartOpen, setCartOpen, removeFromCart } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <>
      {/* ── Main Navbar ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-deep-black/95 backdrop-blur-xl border-b border-gold/10 py-3'
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-14">

            {/* Left links */}
            <div className="hidden lg:flex items-center gap-10">
              <Link to="/products" className="nav-link group">
                <span className="section-label text-white/60 group-hover:text-gold transition-colors duration-300">Collection</span>
              </Link>
              <Link to="/about" className="nav-link group">
                <span className="section-label text-white/60 group-hover:text-gold transition-colors duration-300">Our Story</span>
              </Link>
              <Link to="/contact" className="nav-link group">
                <span className="section-label text-white/60 group-hover:text-gold transition-colors duration-300">Contact</span>
              </Link>
            </div>

            {/* Center Logo */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center group">
              <span className="font-serif text-xl md:text-2xl tracking-[0.3em] text-white group-hover:text-gold transition-colors duration-500 uppercase">
                SM Watch
              </span>
              <div className="h-px w-0 group-hover:w-full bg-gold transition-all duration-500 mt-0.5" />
            </Link>

            {/* Right controls */}
            <div className="hidden lg:flex items-center gap-7 ml-auto">
              {isAuthenticated && user?.is_staff && (
                <a href="/dashboard/" className="section-label text-gold/70 hover:text-gold transition-colors duration-300 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" /> Admin
                </a>
              )}
              <button onClick={() => setSearchOpen(true)} className="text-white/50 hover:text-gold transition-colors duration-300">
                <Search className="w-4 h-4" />
              </button>
              {isAuthenticated ? (
                <>
                  <Link to="/wishlist" className="text-white/50 hover:text-gold transition-colors duration-300">
                    <Heart className="w-4 h-4" />
                  </Link>
                  <Link to="/profile" className="text-white/50 hover:text-gold transition-colors duration-300">
                    <User className="w-4 h-4" />
                  </Link>
                  <button onClick={handleLogout} className="text-white/40 hover:text-red-400 transition-colors duration-300">
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="section-label text-white/60 hover:text-gold transition-colors duration-300">Sign In</Link>
                  <Link to="/register" className="btn-luxury !py-2 !px-5 !text-[0.6rem]">Register</Link>
                </>
              )}
              <button onClick={() => setCartOpen(true)} className="relative text-white/50 hover:text-gold transition-colors duration-300">
                <ShoppingBag className="w-4.5 h-4.5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold text-deep-black text-[9px] font-semibold flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile controls */}
            <div className="lg:hidden flex items-center gap-5 ml-auto">
              <button onClick={() => setCartOpen(true)} className="relative text-white/60">
                <ShoppingBag className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-gold text-deep-black text-[9px] font-semibold flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white/60">
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-0 z-40 pt-24 pb-8 px-8 bg-deep-black/98 backdrop-blur-xl border-b border-gold/10 flex flex-col gap-6"
          >
            <Link to="/products" className="font-serif text-2xl text-white/80 hover:text-gold transition-colors">Collection</Link>
            <Link to="/about" className="font-serif text-2xl text-white/80 hover:text-gold transition-colors">Our Story</Link>
            <Link to="/contact" className="font-serif text-2xl text-white/80 hover:text-gold transition-colors">Contact</Link>
            <div className="border-t border-white/5 pt-6 flex flex-col gap-4">
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="section-label text-white/50 hover:text-gold transition-colors">My Account</Link>
                  <Link to="/wishlist" className="section-label text-white/50 hover:text-gold transition-colors">Saved Watches</Link>
                  {user?.is_staff && (
                    <a href="/dashboard/" className="section-label text-gold/70">Admin Dashboard</a>
                  )}
                  <button onClick={handleLogout} className="section-label text-red-400/70 text-left">Sign Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="section-label text-white/50 hover:text-gold transition-colors">Sign In</Link>
                  <Link to="/register" className="section-label text-white/50 hover:text-gold transition-colors">Register</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Search Overlay ── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-deep-black/97 backdrop-blur-xl flex flex-col items-center justify-center px-6"
          >
            <button onClick={() => setSearchOpen(false)} className="absolute top-8 right-8 text-white/40 hover:text-gold transition-colors">
              <X className="w-7 h-7" />
            </button>
            <p className="section-label text-gold mb-8">Search Collection</p>
            <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl">
              <div className="relative border-b border-white/20 focus-within:border-gold transition-colors pb-2">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search timepieces..."
                  className="w-full bg-transparent text-3xl md:text-5xl font-serif text-white text-center outline-none placeholder-white/20"
                />
              </div>
            </form>
            <div className="flex gap-3 mt-12">
              {['Luxury', 'Sport', 'Heritage', 'Limited'].map((t) => (
                <button
                  key={t}
                  onClick={() => { navigate(`/products?q=${t}`); setSearchOpen(false); }}
                  className="px-5 py-2 border border-white/10 text-[0.65rem] tracking-widest uppercase text-white/40 hover:border-gold hover:text-gold transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Cart Drawer ── */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-[60] overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="absolute inset-0 bg-black"
            />
            <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 200 }}
                className="w-full h-full bg-[#0D0D0D] border-l border-gold/10 flex flex-col"
              >
                {/* Header */}
                <div className="px-8 py-7 flex items-center justify-between border-b border-gold/10">
                  <div>
                    <h2 className="font-serif text-lg text-white tracking-wider">Your Selection</h2>
                    <p className="section-label text-gold/60 mt-0.5">{cartItemCount} {cartItemCount === 1 ? 'piece' : 'pieces'}</p>
                  </div>
                  <button onClick={() => setCartOpen(false)} className="text-white/30 hover:text-gold transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {cartItems.length > 0 ? (
                  <>
                    <div className="flex-1 overflow-y-auto py-6 px-8 space-y-6">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4 pb-6 border-b border-white/5">
                          <div className="w-16 h-16 bg-charcoal border border-gold/10 flex-shrink-0 flex items-center justify-center p-2">
                            {item.product.main_image
                              ? <img src={item.product.main_image} alt={item.product.name} className="w-full h-full object-contain" />
                              : <ShoppingBag className="w-6 h-6 text-white/20" />
                            }
                          </div>
                          <div className="flex-1 min-w-0">
                            <Link
                              to={`/products/${item.product.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="font-serif text-sm text-white hover:text-gold transition-colors block truncate"
                            >
                              {item.product.name}
                            </Link>
                            <p className="section-label text-gold/50 mt-0.5">{item.product.brand}</p>
                            <p className="text-xs text-white/30 mt-1">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right flex flex-col justify-between">
                            <p className="font-serif text-sm text-gold">${item.product.price}</p>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-[0.6rem] uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="px-8 py-7 border-t border-gold/10 space-y-5">
                      <div className="flex justify-between items-center">
                        <span className="section-label text-white/40">Total</span>
                        <span className="font-serif text-xl text-gold">${totalPrice}</span>
                      </div>
                      <p className="section-label text-white/20 text-center">Complimentary worldwide shipping</p>
                      <div className="space-y-3">
                        <Link to="/cart" onClick={() => setCartOpen(false)} className="btn-luxury block w-full text-center">
                          View Bag
                        </Link>
                        <Link to="/checkout" onClick={() => setCartOpen(false)} className="btn-luxury-solid block w-full text-center">
                          Checkout
                        </Link>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-5">
                    <ShoppingBag className="w-14 h-14 text-gold/20" />
                    <p className="font-serif text-lg text-white/40">Your selection is empty</p>
                    <p className="section-label text-white/25">Discover our collection of luxury timepieces</p>
                    <button onClick={() => { setCartOpen(false); navigate('/products'); }} className="btn-luxury mt-4">
                      Explore Collection
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
