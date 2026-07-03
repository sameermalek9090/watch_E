import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MapPin, Plus, Minus, Package, Shield, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getCookie } from '../context/AuthContext';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [descOpen, setDescOpen] = useState(true);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [shippingOpen, setShippingOpen] = useState(false);
  const [wishlistSaved, setWishlistSaved] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');

  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch(`/api/products/${slug}/`)
      .then(res => res.json())
      .then(data => { setProduct(data.product); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (isAuthenticated && product) {
      fetch('/api/wishlist/')
        .then(res => res.json())
        .then(data => {
          setWishlistSaved(data.wishlist_items?.some(item => item.product.id === product.id));
        })
        .catch(() => {});
    }
  }, [isAuthenticated, product]);

  const handleQtyChange = (val) => {
    const next = quantity + val;
    if (next >= 1 && next <= (product?.stock || 5)) setQuantity(next);
  };

  const handleAddToBag = async (e) => {
    e.preventDefault();
    if (!product) return;
    const res = await addToCart(product.id, quantity);
    if (res.success) triggerToast('Added to your selection', 'success');
    else triggerToast(res.error || 'Failed to add item', 'error');
  };

  const handleAddToWishlist = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    const url = wishlistSaved
      ? `/api/wishlist/remove/${product.id}/`
      : `/api/wishlist/add/${product.id}/`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': getCookie('csrftoken') || '' },
      });
      if (response.ok) {
        setWishlistSaved(!wishlistSaved);
        triggerToast(wishlistSaved ? 'Removed from wishlist' : 'Saved to your collection', 'success');
      }
    } catch {}
  };

  const triggerToast = (msg, type = 'success') => {
    setToastMsg(msg);
    setToastType(type);
    setTimeout(() => setToastMsg(''), 3500);
  };

  if (loading) return (
    <div className="bg-deep-black min-h-screen flex items-center justify-center pt-20">
      <div className="flex flex-col items-center gap-5">
        <div className="w-12 h-12 border border-gold/20 border-t-gold rounded-full animate-spin" />
        <p className="section-label text-white/30">Loading timepiece details...</p>
      </div>
    </div>
  );

  if (!product) return (
    <div className="bg-deep-black min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="text-center max-w-sm border border-gold/15 p-12 bg-card-bg">
        <p className="section-label text-gold mb-4">Not Found</p>
        <h2 className="font-serif text-2xl text-white mb-6">Timepiece Not Found</h2>
        <p className="text-white/40 text-sm mb-8">The watch you're looking for is unavailable or restricted.</p>
        <Link to="/products" className="btn-luxury-solid">Back to Collection</Link>
      </div>
    </div>
  );

  const images = product.images?.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'];

  const AccordionItem = ({ title, isOpen, onToggle, children }) => (
    <div className="border-b border-gold/10">
      <button type="button" onClick={onToggle} className="w-full py-5 flex justify-between items-center group">
        <span className="section-label text-white/70 group-hover:text-gold transition-colors">{title}</span>
        <Plus className={`w-4 h-4 text-gold/40 transition-transform duration-300 ${isOpen ? 'rotate-45 text-gold' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-white/45 text-sm leading-relaxed">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="bg-deep-black min-h-screen text-white pt-20">

      {/* Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className={`fixed bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-4 border-l-4 shadow-2xl bg-[#0D0D0D] ${
              toastType === 'success' ? 'border-gold' : 'border-red-500'
            }`}
          >
            <span className="text-sm text-white">{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 pb-4">
        <div className="flex items-center gap-3 text-[0.65rem] uppercase tracking-widest text-white/30">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-gold transition-colors">Collection</Link>
          <span>/</span>
          <span className="text-gold/60">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ── Image Gallery ── */}
          <div className="sticky top-28">
            {/* Main image */}
            <div className="relative bg-[#0D0D0D] border border-gold/10 flex items-center justify-center p-12 aspect-square overflow-hidden group">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={images[activeImage]}
                alt={product.name}
                className="max-w-full max-h-full object-contain filter drop-shadow-[0_30px_60px_rgba(201,168,76,0.2)] group-hover:scale-105 transition-transform duration-700"
              />
              {/* Gold corner accents */}
              <div className="absolute top-4 left-4 w-5 h-5 border-t border-l border-gold/30" />
              <div className="absolute top-4 right-4 w-5 h-5 border-t border-r border-gold/30" />
              <div className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-gold/30" />
              <div className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-gold/30" />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-16 h-16 border flex-shrink-0 bg-[#0D0D0D] p-1.5 transition-all duration-300 ${
                      activeImage === idx ? 'border-gold' : 'border-gold/15 hover:border-gold/40'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Info ── */}
          <div className="pt-4">
            <p className="section-label text-gold mb-4">{product.category?.name}</p>
            <h1 className="font-serif text-4xl md:text-5xl text-white mb-2 leading-tight">{product.name}</h1>
            <p className="section-label text-white/30 mb-8">{product.brand?.name}</p>

            <div className="divider-gold mb-8" />

            <p className="font-serif text-4xl text-gold mb-10">${product.price}</p>

            {/* Quantity + Add to cart */}
            <form onSubmit={handleAddToBag} className="space-y-4 mb-8">
              <div className="flex gap-4">
                {/* Qty */}
                <div className="flex items-center border border-gold/20 bg-card-bg">
                  <button type="button" onClick={() => handleQtyChange(-1)} className="px-4 py-3 text-white/40 hover:text-gold transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-serif text-white">{quantity}</span>
                  <button type="button" onClick={() => handleQtyChange(1)} className="px-4 py-3 text-white/40 hover:text-gold transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {product.stock > 0 ? (
                  <button type="submit" className="btn-luxury-solid flex-1">
                    Add To Cart
                  </button>
                ) : (
                  <button type="button" disabled className="flex-1 border border-white/8 text-white/20 text-[0.7rem] uppercase tracking-widest cursor-not-allowed py-3">
                    Out of Stock
                  </button>
                )}
              </div>

              <div className="flex items-center gap-6 pt-2">
                <button
                  type="button"
                  onClick={handleAddToWishlist}
                  className="flex items-center gap-2 section-label text-white/40 hover:text-gold transition-colors group"
                >
                  <Heart className={`w-4 h-4 transition-colors ${wishlistSaved ? 'fill-gold text-gold' : 'group-hover:text-gold'}`} />
                  {wishlistSaved ? 'Saved' : 'Save to Wishlist'}
                </button>
                <span className="text-white/10">|</span>
                <Link to="/contact" className="flex items-center gap-2 section-label text-white/40 hover:text-gold transition-colors">
                  <MapPin className="w-4 h-4" /> Find Boutique
                </Link>
              </div>
            </form>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {[
                { icon: Package, label: 'Complimentary Shipping' },
                { icon: Shield,  label: 'Authenticity Guaranteed' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 border border-gold/10 px-4 py-3 bg-card-bg">
                  <Icon className="w-4 h-4 text-gold/50 flex-shrink-0" />
                  <span className="text-[0.65rem] uppercase tracking-wide text-white/40">{label}</span>
                </div>
              ))}
            </div>

            {/* Stock info */}
            {product.stock > 0 && (
              <p className="section-label text-white/25 mb-8">
                {product.stock} {product.stock === 1 ? 'piece' : 'pieces'} available
              </p>
            )}

            {/* Accordions */}
            <div className="border-t border-gold/10 mt-8">
              <AccordionItem title="Description" isOpen={descOpen} onToggle={() => setDescOpen(!descOpen)}>
                <p>{product.description}</p>
              </AccordionItem>

              <AccordionItem title="Technical Specifications" isOpen={specsOpen} onToggle={() => setSpecsOpen(!specsOpen)}>
                <dl className="space-y-3">
                  {[
                    ['Brand',    product.brand?.name],
                    ['Category', product.category?.name],
                    ['Reference', `CAL-${String(product.id).padStart(4, '0')}`],
                    ['Stock',    `${product.stock} Available`],
                  ].map(([key, val]) => (
                    <div key={key} className="flex gap-4">
                      <dt className="section-label text-gold/50 w-28 flex-shrink-0">{key}</dt>
                      <dd className="text-white/60 text-sm">{val}</dd>
                    </div>
                  ))}
                </dl>
              </AccordionItem>

              <AccordionItem title="Shipping & Returns" isOpen={shippingOpen} onToggle={() => setShippingOpen(!shippingOpen)}>
                <p>Complimentary worldwide shipping on all orders. Each timepiece is insured and delivered in our signature presentation box. Returns accepted within 14 days of delivery.</p>
              </AccordionItem>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

