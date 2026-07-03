import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Shield, Zap, Droplets, Settings, Star } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

const features = [
  { icon: Settings, title: 'Swiss Movement',  desc: 'Unyielding precision powered by world-renowned Swiss automated mechanics.' },
  { icon: Shield,   title: 'Sapphire Glass',  desc: 'Scratch-resistant crystal ensuring your watch face remains pristine forever.' },
  { icon: Droplets, title: 'Water Resistant', desc: 'Engineered to withstand depths up to 300 metres, perfect for diving.' },
  { icon: Zap,      title: 'Automatic',       desc: 'Self-winding mechanism driven by the kinetic motion of your wrist.' },
];

const stats = [
  { value: '1924', label: 'Est.' },
  { value: '12+',  label: 'Collections' },
  { value: '50+',  label: 'Countries' },
  { value: '100%', label: 'Swiss Made' },
];

// Skeleton card used while loading
function SkeletonCard() {
  return (
    <div className="bg-card-bg border border-gold/8 animate-pulse">
      <div className="aspect-square bg-white/3" />
      <div className="p-5 space-y-3">
        <div className="h-3 bg-white/5 rounded w-1/3" />
        <div className="h-4 bg-white/5 rounded w-3/4" />
        <div className="h-4 bg-white/5 rounded w-1/2" />
      </div>
    </div>
  );
}

export default function Home() {
  const [allProducts, setAllProducts]       = useState([]);
  const [categories, setCategories]         = useState([]);
  const [loading, setLoading]               = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    Promise.all([
      fetch('/api/products/').then(r => r.json()),
      fetch('/api/categories/').then(r => r.json()),
    ])
      .then(([prodData, catData]) => {
        setAllProducts(prodData.products || []);
        setCategories(catData.categories || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const featured   = allProducts.filter(p => p.is_featured).slice(0, 3);
  const trending   = allProducts.slice(0, 4);
  const filtered   = activeCategory === 'all'
    ? allProducts
    : allProducts.filter(p => p.category?.slug === activeCategory);

  return (
    <div className="bg-deep-black text-white overflow-hidden">

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=2000&q=85"
            alt="hero"
            className="w-full h-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black/70 via-deep-black/40 to-deep-black" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-black via-transparent to-deep-black/60" />
        </div>

        {/* Floating hero watch */}
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[4%] lg:right-[8%] top-1/2 -translate-y-1/2 w-52 md:w-72 lg:w-[400px] hidden sm:block z-0 pointer-events-none"
        >
          <img
            src="https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=700&q=85"
            alt="SM Watch"
            className="w-full object-contain filter drop-shadow-[0_40px_80px_rgba(201,168,76,0.25)]"
          />
        </motion.div>

        {/* Hero text */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-28 pb-20">
          <motion.div initial="hidden" animate="visible" className="max-w-xl">
            <motion.p custom={0} variants={fadeUp} className="section-label text-gold mb-6">
              Masterpiece of Time
            </motion.p>
            <motion.h1
              custom={1} variants={fadeUp}
              className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-8 text-white"
            >
              Elegance<br />In Every<br />
              <span className="text-gold-shimmer italic">Tick.</span>
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} className="text-white/45 text-sm md:text-base leading-relaxed max-w-sm mb-12">
              Experience the pinnacle of Swiss craftsmanship with SM Watch's exclusive collection of luxury timepieces.
            </motion.p>
            <motion.div custom={3} variants={fadeUp} className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-luxury-solid flex items-center gap-3 group">
                Explore Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#featured" className="btn-luxury">Discover More</a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/25 z-10"
        >
          <span className="section-label text-[0.5rem]">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          STATS BANNER
      ═══════════════════════════════════════ */}
      <div className="border-y border-gold/10 bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`py-10 text-center ${i < 3 ? 'border-r border-gold/10' : ''}`}
            >
              <p className="font-serif text-3xl md:text-4xl text-gold mb-1">{value}</p>
              <p className="section-label text-white/35">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          FEATURED COLLECTIONS
      ═══════════════════════════════════════ */}
      <section id="featured" className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p className="section-label text-gold mb-4">Exquisite Series</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white">Featured Collections</h2>
            <div className="divider-gold mx-auto mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading
              ? [0, 1, 2].map(i => <SkeletonCard key={i} />)
              : (featured.length > 0 ? featured : allProducts.slice(0, 3)).map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="group bg-card-bg border border-gold/10 hover:border-gold/40 transition-all duration-500 overflow-hidden"
                >
                  <div className="aspect-square bg-[#0D0D0D] flex items-center justify-center p-10 overflow-hidden">
                    {product.main_image ? (
                      <img
                        src={product.main_image}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_20px_50px_rgba(201,168,76,0.2)]"
                      />
                    ) : (
                      <div className="w-24 h-24 border border-gold/10 rounded-full flex items-center justify-center">
                        <span className="font-serif text-3xl text-gold/20">SM</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 border-t border-gold/8">
                    <p className="section-label text-gold/50 mb-2">{product.brand?.name}</p>
                    <h3 className="font-serif text-lg text-white group-hover:text-gold transition-colors duration-300 mb-3">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="font-serif text-gold text-xl">${Number(product.price).toLocaleString()}</p>
                      <Link
                        to={`/products/${product.slug}`}
                        className="section-label text-gold/50 hover:text-gold transition-colors inline-flex items-center gap-1.5 group/link"
                      >
                        View
                        <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            }
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TRENDING TIMEPIECES
      ═══════════════════════════════════════ */}
      <section className="py-28 bg-[#0C0C0C] border-y border-gold/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="section-label text-gold mb-3">New Arrivals</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white">Trending Timepieces</h2>
            </div>
            <Link to="/products" className="btn-luxury !py-2.5 !px-6 hidden md:inline-flex items-center gap-2 group">
              View All
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {loading
              ? [0, 1, 2, 3].map(i => <SkeletonCard key={i} />)
              : trending.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="product-card group"
                >
                  <Link to={`/products/${product.slug}`} className="block">
                    <div className="relative bg-[#0D0D0D] border border-gold/8 hover:border-gold/30 transition-all duration-500 overflow-hidden aspect-square flex items-center justify-center p-6">
                      {product.main_image ? (
                        <img
                          src={product.main_image}
                          alt={product.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_10px_30px_rgba(201,168,76,0.15)]"
                        />
                      ) : (
                        <div className="w-16 h-16 border border-gold/10 rounded-full" />
                      )}
                      <div className="overlay-btn absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-center">
                        <span className="section-label text-gold text-[0.55rem]">Quick View</span>
                      </div>
                    </div>
                    <div className="pt-4 px-1">
                      <p className="section-label text-gold/40 mb-1">{product.category?.name}</p>
                      <h3 className="font-serif text-sm text-white group-hover:text-gold transition-colors leading-snug mb-2">
                        {product.name}
                      </h3>
                      <p className="font-serif text-gold">${Number(product.price).toLocaleString()}</p>
                    </div>
                  </Link>
                </motion.div>
              ))
            }
          </div>

          <div className="text-center mt-10 md:hidden">
            <Link to="/products" className="btn-luxury">View All</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SHOP BY COLLECTION  (category tabs)
      ═══════════════════════════════════════ */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="section-label text-gold mb-4">Browse by Series</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white">Shop by Collection</h2>
            <div className="divider-gold mx-auto mt-6" />
          </motion.div>

          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 text-[0.65rem] uppercase tracking-widest border transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-white/10 text-white/40 hover:border-gold/40 hover:text-gold/70'
              }`}
            >
              All ({allProducts.length})
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-5 py-2.5 text-[0.65rem] uppercase tracking-widest border transition-all duration-300 ${
                  activeCategory === cat.slug
                    ? 'border-gold bg-gold/10 text-gold'
                    : 'border-white/10 text-white/40 hover:border-gold/40 hover:text-gold/70'
                }`}
              >
                {cat.name} ({allProducts.filter(p => p.category?.slug === cat.slug).length})
              </button>
            ))}
          </div>

          {/* Filtered grid */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {loading
              ? [0,1,2,3,4,5,6,7].map(i => <SkeletonCard key={i} />)
              : filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="product-card group"
                >
                  <Link to={`/products/${product.slug}`} className="block bg-card-bg border border-gold/8 hover:border-gold/30 transition-all duration-500 overflow-hidden">
                    <div className="aspect-square bg-[#0D0D0D] flex items-center justify-center p-6 overflow-hidden relative">
                      {product.main_image ? (
                        <img
                          src={product.main_image}
                          alt={product.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_10px_30px_rgba(201,168,76,0.12)]"
                        />
                      ) : (
                        <span className="font-serif text-2xl text-gold/10">SM</span>
                      )}
                      {product.stock === 0 && (
                        <div className="absolute top-3 left-3 border border-white/15 bg-deep-black/80 px-2 py-1">
                          <span className="text-[0.55rem] uppercase tracking-widest text-white/40">Sold Out</span>
                        </div>
                      )}
                      <div className="overlay-btn absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-center">
                        <span className="section-label text-gold text-[0.55rem] flex items-center justify-center gap-1">
                          View Details <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4 border-t border-gold/8">
                      <p className="section-label text-gold/40 mb-1 truncate">{product.brand?.name}</p>
                      <h3 className="font-serif text-sm text-white group-hover:text-gold transition-colors truncate mb-2">
                        {product.name}
                      </h3>
                      <p className="font-serif text-gold">${Number(product.price).toLocaleString()}</p>
                    </div>
                  </Link>
                </motion.div>
              ))
            }
          </motion.div>

          <div className="text-center mt-12">
            <Link to="/products" className="btn-luxury-solid inline-flex items-center gap-2 group">
              View Full Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          HERITAGE BANNER
      ═══════════════════════════════════════ */}
      <section className="py-28 md:py-40 bg-[#0C0C0C] border-y border-gold/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="section-label text-gold mb-5">Our Heritage</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
                A Legacy of<br />
                <span className="italic text-gold">Precision</span>
              </h2>
              <div className="divider-gold mb-8" />
              <p className="text-white/45 text-sm leading-relaxed mb-10">
                Since 1924, SM Watch has been at the forefront of horological innovation. Every timepiece is a testament to our commitment to craftsmanship, utilizing only the finest materials and masterful Swiss techniques to create watches that transcend time itself.
              </p>
              <Link to="/about" className="btn-luxury">Read Our Story</Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 border border-gold/8 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1541643600914-78b084683702?w=900&q=85"
                alt="Swiss watchmaking craftsmanship"
                className="w-full h-[450px] object-cover grayscale opacity-75"
              />
              <div className="absolute -bottom-5 -right-5 bg-[#0C0C0C] border border-gold/20 p-6 hidden md:block">
                <p className="font-serif text-3xl text-gold">100+</p>
                <p className="section-label text-white/40 mt-1">Years of Heritage</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          THE SM WATCH STANDARD
      ═══════════════════════════════════════ */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="section-label text-gold mb-4">Engineering Excellence</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white">The SM Watch Standard</h2>
            <div className="divider-gold mx-auto mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group text-center p-8 border border-gold/8 hover:border-gold/25 transition-all duration-500 bg-[#0A0A0A] hover:bg-card-bg"
              >
                <div className="w-14 h-14 border border-gold/20 flex items-center justify-center mx-auto mb-6 group-hover:border-gold/60 transition-colors duration-500">
                  <Icon className="w-6 h-6 text-gold/50 group-hover:text-gold transition-colors duration-500" />
                </div>
                <h3 className="font-serif text-lg text-white mb-3">{title}</h3>
                <p className="text-xs text-white/35 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TESTIMONIAL / TRUST STRIP
      ═══════════════════════════════════════ */}
      <section className="py-20 bg-[#0C0C0C] border-y border-gold/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-gold text-gold" />
            ))}
          </div>
          <blockquote className="font-serif text-xl md:text-2xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-6 italic">
            "The SM Watch Imperial Gold is not merely a timepiece — it is a work of art that I will pass on to my children."
          </blockquote>
          <p className="section-label text-gold/50">— A. Laurent, Geneva</p>
        </div>
      </section>

    </div>
  );
}
