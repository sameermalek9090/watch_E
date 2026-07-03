import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-gold/10 text-white">

      {/* ── Newsletter ── */}
      <div className="border-b border-gold/10 py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="section-label text-gold mb-2">Join The Exclusive Club</p>
            <p className="font-serif text-xl text-white/80">Subscribe for new releases & private events</p>
          </div>
          <form className="flex w-full max-w-sm" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-white/5 border border-gold/20 border-r-0 px-5 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-gold transition-colors"
            />
            <button type="submit" className="btn-luxury-solid !px-6 !py-3 whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-12">

        {/* Brand column */}
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="inline-block mb-4">
            <h3 className="font-serif text-2xl tracking-[0.25em] text-white hover:text-gold transition-colors">SM Watch</h3>
          </Link>
          <div className="divider-gold mb-5" />
          <p className="text-xs text-white/35 leading-relaxed max-w-xs mb-8">
            Crafting luxurious timepieces since 1924. Every watch is a symphony of precision engineering and elegant design.
          </p>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="w-9 h-9 border border-gold/20 flex items-center justify-center text-white/40 hover:border-gold hover:text-gold transition-all duration-300">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className="w-9 h-9 border border-gold/20 flex items-center justify-center text-white/40 hover:border-gold hover:text-gold transition-all duration-300">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="w-9 h-9 border border-gold/20 flex items-center justify-center text-white/40 hover:border-gold hover:text-gold transition-all duration-300">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="section-label text-white mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {[['Home', '/'], ['Our Story', '/about'], ['Collection', '/products'], ['Contact Us', '/contact']].map(([label, href]) => (
              <li key={href}>
                <Link to={href} className="text-xs text-white/40 hover:text-gold transition-colors uppercase tracking-wider">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h4 className="section-label text-white mb-6">Customer Care</h4>
          <ul className="space-y-4">
            {['Shipping Policy', 'Returns & Exchanges', 'Warranty', 'FAQ'].map((item) => (
              <li key={item}>
                <a href="#" className="text-xs text-white/40 hover:text-gold transition-colors uppercase tracking-wider">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="section-label text-white mb-6">Contact Info</h4>
          <ul className="space-y-4 text-xs text-white/40">
            <li className="flex gap-2 items-start">
              <span className="text-gold/50 mt-0.5">◈</span>
              <span className="leading-relaxed">123 Luxury Ave,<br />Geneva, Switzerland</span>
            </li>
            <li className="flex gap-2 items-center">
              <span className="text-gold/50">◈</span>
              <a href="tel:+41221234567" className="hover:text-gold transition-colors">+41 22 123 45 67</a>
            </li>
            <li className="flex gap-2 items-center">
              <span className="text-gold/50">◈</span>
              <a href="mailto:contact@smwatch.com" className="hover:text-gold transition-colors">contact@smwatch.com</a>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-gold/10 py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/25">© 2026 SM Watch. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-[0.65rem] uppercase tracking-widest text-white/25 hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="text-[0.65rem] uppercase tracking-widest text-white/25 hover:text-gold transition-colors">Terms</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
