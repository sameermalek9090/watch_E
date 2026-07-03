import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ArrowRight, Search, X } from 'lucide-react';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortOpen, setSortOpen] = useState(false);
  const [sort, setSort] = useState('default');

  const currentCategory = searchParams.get('category') || '';
  const currentQuery = searchParams.get('q') || '';

  useEffect(() => {
    fetch('/api/categories/')
      .then(res => res.json())
      .then(data => setCategories(data.categories || []))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    setLoading(true);
    const url = new URL('/api/products/', window.location.origin);
    if (currentCategory) url.searchParams.set('category', currentCategory);
    if (currentQuery)    url.searchParams.set('q', currentQuery);
    fetch(url)
      .then(res => res.json())
      .then(data => { setProducts(data.products || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [currentCategory, currentQuery]);

  const handleCategoryChange = (slug) => {
    const params = new URLSearchParams(searchParams);
    slug ? params.set('category', slug) : params.delete('category');
    setSearchParams(params);
  };

  const handleClearFilters = () => setSearchParams(new URLSearchParams());

  const sortedProducts = [...products].sort((a, b) => {
    if (sort === 'price-asc')  return parseFloat(a.price) - parseFloat(b.price);
    if (sort === 'price-desc') return parseFloat(b.price) - parseFloat(a.price);
    if (sort === 'name')       return a.name.localeCompare(b.name);
    return 0;
  });

  const sortLabels = { default: 'Default', 'price-asc': 'Price: Low–High', 'price-desc': 'Price: High–Low', name: 'Name A–Z' };

  return (
    <div className="bg-deep-black min-h-screen text-white pt-24">

      {/* ── Page Header ── */}
      <div className="relative py-20 border-b border-gold/10 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black/60 to-deep-black" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <p className="section-label text-gold mb-4">Exquisite Timepieces</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Our Collection</h1>
          <p className="text-white/40 text-sm mt-5 max-w-xl mx-auto leading-relaxed">
            Browse SM Watch's full range of meticulously crafted luxury timepieces, designed for those who appreciate the finer things in life.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">

        {/* ── Filters bar ── */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 mb-10 pb-8 border-b border-gold/10">
          {/* Category tabs */}
          <div className="flex items-center gap-1 flex-wrap">
            <button
              onClick={() => handleCategoryChange('')}
              className={`px-4 py-2 text-[0.65rem] uppercase tracking-widest transition-all duration-300 border ${
                !currentCategory
                  ? 'border-gold text-gold bg-gold/5'
                  : 'border-white/10 text-white/40 hover:border-gold/40 hover:text-gold/70'
              }`}
            >
              All Watches
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`px-4 py-2 text-[0.65rem] uppercase tracking-widest transition-all duration-300 border ${
                  currentCategory === cat.slug
                    ? 'border-gold text-gold bg-gold/5'
                    : 'border-white/10 text-white/40 hover:border-gold/40 hover:text-gold/70'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Sort + clear */}
          <div className="flex items-center gap-4">
            {currentQuery && (
              <div className="flex items-center gap-2 text-xs text-white/40 border border-white/10 px-3 py-2">
                <Search className="w-3 h-3" />
                <span>"{currentQuery}"</span>
                <button onClick={handleClearFilters} className="text-gold hover:text-gold/70 ml-1">
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 border border-white/10 px-4 py-2 text-[0.65rem] uppercase tracking-widest text-white/50 hover:border-gold/40 hover:text-gold transition-all duration-300"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                {sortLabels[sort]}
              </button>
              <AnimatePresence>
                {sortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 top-full mt-1 bg-card-bg border border-gold/15 z-20 w-44 shadow-xl"
                  >
                    {Object.entries(sortLabels).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => { setSort(key); setSortOpen(false); }}
                        className={`block w-full text-left px-4 py-3 text-[0.65rem] uppercase tracking-widest transition-colors ${
                          sort === key ? 'text-gold bg-gold/5' : 'text-white/50 hover:text-gold hover:bg-white/3'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── Results count ── */}
        {!loading && (
          <p className="section-label text-white/30 mb-8">
            Showing {sortedProducts.length > 0 ? `1-${sortedProducts.length} of ${sortedProducts.length}` : '0'} results
          </p>
        )}

        {/* ── Product Grid ── */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(s => (
              <div key={s} className="bg-card-bg border border-gold/8 animate-pulse">
                <div className="aspect-square bg-white/5" />
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-white/5 rounded w-3/4" />
                  <div className="h-3 bg-white/5 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {sortedProducts.length > 0 ? sortedProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="product-card group"
                >
                  <Link to={`/products/${product.slug}`} className="block bg-card-bg border border-gold/8 hover:border-gold/30 transition-all duration-500 overflow-hidden">
                    {/* Image */}
                    <div className="relative aspect-square bg-[#0D0D0D] flex items-center justify-center p-10 overflow-hidden">
                      {product.stock === 0 && (
                        <div className="absolute top-4 left-4 z-10 px-3 py-1 border border-white/20 bg-deep-black">
                          <span className="text-[0.6rem] uppercase tracking-widest text-white/50">Unavailable</span>
                        </div>
                      )}
                      {product.main_image ? (
                        <img
                          src={product.main_image}
                          alt={product.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_20px_40px_rgba(201,168,76,0.12)]"
                        />
                      ) : (
                        <div className="w-20 h-20 border border-gold/10 rounded-full flex items-center justify-center">
                          <span className="text-gold/20 text-2xl font-serif">C</span>
                        </div>
                      )}
                      <div className="overlay-btn absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent text-center">
                        <span className="section-label text-gold flex items-center justify-center gap-2">
                          View Details <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="p-6 border-t border-gold/8">
                      <p className="section-label text-gold/40 mb-2">{product.category?.name || ''}</p>
                      <h3 className="font-serif text-base text-white group-hover:text-gold transition-colors duration-300 mb-3">
                        {product.name}
                      </h3>
                      <p className="font-serif text-gold text-lg">${product.price}</p>
                    </div>
                  </Link>
                </motion.div>
              )) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full py-32 text-center"
                >
                  <div className="w-16 h-16 border border-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Search className="w-6 h-6 text-gold/30" />
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-3">No timepieces found</h3>
                  <p className="text-white/35 text-sm mb-8">We couldn't find any watches matching your selection.</p>
                  <button onClick={handleClearFilters} className="btn-luxury-solid">Clear Filters</button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

