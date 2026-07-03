import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-deep-black text-white overflow-hidden pt-20">

      {/* ── Hero ── */}
      <section className="relative py-32 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Watchmaking"
            className="w-full h-full object-cover opacity-15 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black/50 via-transparent to-deep-black" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <p className="section-label text-gold mb-5">Heritage & Craftsmanship</p>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">Our Story</h1>
          <div className="divider-gold mx-auto" />
        </div>
      </section>

      {/* ── Century of Excellence ── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label text-gold mb-4">Since 1924</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
              A Century of<br /><span className="italic text-gold">Excellence</span>
            </h2>
            <div className="divider-gold mb-8" />
            <p className="text-white/45 text-sm leading-relaxed mb-6">
              Founded in 1924 in the heart of Geneva, Switzerland, SM Watch began as a small atelier dedicated to the pursuit of absolute precision. Our founder, Henri Dubois, believed that a watch was not merely an instrument to tell time, but a companion that holds the moments of a lifetime.
            </p>
            <p className="text-white/45 text-sm leading-relaxed mb-10">
              Today, nearly a century later, we continue to uphold his vision. Every SM Watch timepiece is assembled by hand, requiring hundreds of hours of meticulous labor by our master watchmakers. We blend traditional techniques with avant-garde materials to create watches that are both classic and revolutionary.
            </p>
            <Link to="/products" className="btn-luxury">Explore Collection</Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-3 border border-gold/8" />
            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683702?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80"
              alt="Craftsmanship"
              className="w-full h-[450px] object-cover grayscale opacity-75"
            />
            <div className="absolute -bottom-6 -left-6 bg-card-bg border border-gold/20 p-6">
              <p className="font-serif text-3xl text-gold">1924</p>
              <p className="section-label text-white/40 mt-1">Year Founded</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Art of Watchmaking ── */}
      <section className="py-24 bg-[#0C0C0C] border-y border-gold/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <img
              src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80"
              alt="Movements"
              className="w-full h-[420px] object-cover grayscale opacity-70"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <p className="section-label text-gold mb-4">Artisanal Mastery</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
              The Art of<br /><span className="italic text-gold">Watchmaking</span>
            </h2>
            <div className="divider-gold mb-8" />
            <p className="text-white/45 text-sm leading-relaxed mb-6">
              Our movements are the heart of our watches. Developed entirely in-house, they are recognized globally for their robustness, accuracy, and beauty. Each component, down to the smallest screw, is polished and decorated by hand.
            </p>
            <p className="text-white/45 text-sm leading-relaxed">
              We source only the finest materials: 18k ethical gold, platinum, and flawless diamonds. Our sapphire crystals are treated with multiple layers of anti-reflective coating to ensure perfect legibility under any condition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '1924', label: 'Founded' },
              { value: '100+', label: 'Years of heritage' },
              { value: '50+', label: 'Countries sold' },
              { value: '10K+', label: 'Happy clients' },
            ].map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center border border-gold/10 py-10 px-6 bg-card-bg"
              >
                <p className="font-serif text-4xl text-gold mb-2">{value}</p>
                <p className="section-label text-white/35">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
