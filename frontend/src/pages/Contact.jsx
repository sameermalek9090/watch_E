import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    e.target.reset();
  };

  return (
    <div className="bg-deep-black text-white pt-20 min-h-screen">

      {/* ── Hero ── */}
      <section className="relative py-24 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt=""
            className="w-full h-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black/40 to-deep-black" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <p className="section-label text-gold mb-4">Get In Touch</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-4">Contact Our<br />Concierge</h1>
          <p className="text-white/40 text-sm mt-4">Our dedicated team responds within 24 hours</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-28">
        <div className="grid lg:grid-cols-5 gap-14">

          {/* ── Contact Info ── */}
          <div className="lg:col-span-2 space-y-8">
            <div className="border border-gold/10 bg-card-bg p-8">
              <h3 className="font-serif text-xl text-white mb-6">Concierge Services</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-8">
                Our dedicated concierge team is at your disposal to assist with enquiries, arrange private viewings, or help you find the perfect timepiece.
              </p>
              <div className="space-y-5">
                {[
                  { icon: MapPin, title: 'Geneva Boutique',    value: '123 Luxury Ave, Geneva, Switzerland' },
                  { icon: Phone,  title: 'Telephone',          value: '+41 22 123 45 67' },
                  { icon: Mail,   title: 'Email',              value: 'concierge@smwatch.com' },
                  { icon: Clock,  title: 'Business Hours',     value: 'Mon–Sat: 9:00 AM – 7:00 PM' },
                ].map(({ icon: Icon, title, value }) => (
                  <div key={title} className="flex gap-4 items-start">
                    <div className="w-9 h-9 border border-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-gold/60" />
                    </div>
                    <div>
                      <p className="section-label text-gold/60 mb-1">{title}</p>
                      <p className="text-sm text-white/50">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gold/10 bg-card-bg p-8">
              <p className="section-label text-gold mb-3">Track Your Order</p>
              <p className="text-white/40 text-sm mb-5">Check the real-time status of your timepiece delivery.</p>
              <button className="btn-luxury flex items-center gap-2 group">
                Track Order
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* ── Contact Form ── */}
          <div className="lg:col-span-3">
            <div className="bg-card-bg border border-gold/12 p-10 relative">
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/30" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/30" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-gold/30" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-gold/30" />

              <h2 className="font-serif text-2xl text-white mb-2">Send a Message</h2>
              <p className="section-label text-white/30 mb-8">We will respond to your enquiry within 24 business hours.</p>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 border border-gold/30 bg-gold/5 px-5 py-4 text-sm text-gold flex items-center gap-3"
                >
                  <span className="text-gold">✓</span>
                  Message sent. Our concierge will be in touch shortly.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="section-label text-white/40 block mb-3">Full Name *</label>
                    <input type="text" required className="input-gold" placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="section-label text-white/40 block mb-3">Email Address *</label>
                    <input type="email" required className="input-gold" placeholder="your@email.com" />
                  </div>
                </div>

                <div>
                  <label className="section-label text-white/40 block mb-3">Subject</label>
                  <input type="text" className="input-gold" placeholder="How can we help you?" />
                </div>

                <div>
                  <label className="section-label text-white/40 block mb-3">Message *</label>
                  <textarea
                    required
                    rows={5}
                    className="input-gold resize-none"
                    placeholder="Please describe your enquiry..."
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-[0.65rem] text-white/20 max-w-xs">
                    Your information is secure and will never be shared with third parties.
                  </p>
                  <button type="submit" className="btn-luxury-solid flex items-center gap-2 group">
                    Send Message
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

