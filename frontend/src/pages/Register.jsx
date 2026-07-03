import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register, isAuthenticated, loading } = useAuth();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', username: '', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/profile');
  }, [isAuthenticated]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    setProcessing(true);
    const res = await register(form.firstName, form.lastName, form.email, form.username, form.password);
    if (!res.success) { setError(res.error || 'Registration failed'); setProcessing(false); }
  };

  if (loading) return (
    <div className="bg-deep-black min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border border-gold/20 border-t-gold rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="bg-deep-black min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] border border-gold/5 rounded-full" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] border border-gold/5 rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.03)_0%,transparent_70%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="text-center mb-12">
          <Link to="/" className="inline-block">
            <span className="font-serif text-2xl tracking-[0.3em] text-white">SM Watch</span>
          </Link>
          <div className="divider-gold mx-auto mt-4 mb-6" />
          <h1 className="font-serif text-3xl text-white mb-2">Create Account</h1>
          <p className="section-label text-white/35">Join our exclusive clientele</p>
        </div>

        {error && (
          <div className="flex items-center gap-3 border border-red-500/30 bg-red-500/5 px-4 py-3 mb-6 text-sm text-red-400">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="bg-card-bg border border-gold/12 p-10 relative">
          <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/30" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/30" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-gold/30" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-gold/30" />

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="section-label text-white/40 block mb-3">First Name</label>
                <input name="firstName" type="text" value={form.firstName} onChange={handleChange} required disabled={processing} className="input-gold" placeholder="First name" />
              </div>
              <div>
                <label className="section-label text-white/40 block mb-3">Last Name</label>
                <input name="lastName" type="text" value={form.lastName} onChange={handleChange} required disabled={processing} className="input-gold" placeholder="Last name" />
              </div>
            </div>

            <div>
              <label className="section-label text-white/40 block mb-3">Email Address</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required disabled={processing} className="input-gold" placeholder="your@email.com" />
            </div>

            <div>
              <label className="section-label text-white/40 block mb-3">Username</label>
              <input name="username" type="text" value={form.username} onChange={handleChange} required disabled={processing} className="input-gold" placeholder="Choose a username" />
            </div>

            <div>
              <label className="section-label text-white/40 block mb-3">Password</label>
              <div className="relative">
                <input name="password" type={showPass ? 'text' : 'password'} value={form.password} onChange={handleChange} required disabled={processing} className="input-gold pr-10" placeholder="Create a password" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-0 top-1/2 -translate-y-1/2 text-white/25 hover:text-gold transition-colors">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="section-label text-white/40 block mb-3">Confirm Password</label>
              <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} required disabled={processing} className="input-gold" placeholder="Confirm your password" />
            </div>

            <button type="submit" disabled={processing} className="btn-luxury-solid w-full mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
              {processing ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gold/10 text-center">
            <p className="text-sm text-white/30">
              Already have an account?{' '}
              <Link to="/login" className="text-gold hover:text-gold/70 transition-colors">Sign In</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
