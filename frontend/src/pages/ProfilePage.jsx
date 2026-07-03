import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Heart, LogOut, FileText, CheckCircle2, AlertCircle, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, isAuthenticated, loading: authLoading, updateProfile, logout } = useAuth();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) navigate('/login?redirect=profile');
  }, [isAuthenticated, authLoading]);

  useEffect(() => {
    if (user) { setFirstName(user.first_name || ''); setLastName(user.last_name || ''); setPhone(user.phone || ''); }
  }, [user]);

  useEffect(() => {
    if (isAuthenticated) {
      setOrdersLoading(true);
      fetch('/api/auth/orders/')
        .then(res => res.json())
        .then(data => { setOrders(data.orders || []); setOrdersLoading(false); })
        .catch(() => setOrdersLoading(false));
    }
  }, [isAuthenticated]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setMessage({ type: '', text: '' });
    const res = await updateProfile(firstName, lastName, phone);
    setMessage(res.success
      ? { type: 'success', text: 'Profile updated successfully.' }
      : { type: 'error', text: res.error || 'Failed to update profile.' });
    setUpdating(false);
    setTimeout(() => setMessage({ type: '', text: '' }), 3500);
  };

  const handleLogout = async () => { await logout(); navigate('/'); };

  const statusColor = (s) => ({
    Pending:    'text-amber-400',
    Processing: 'text-blue-400',
    Shipped:    'text-purple-400',
    Delivered:  'text-gold',
    Cancelled:  'text-red-400',
  }[s] || 'text-white/40');

  if (authLoading) return (
    <div className="bg-deep-black min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border border-gold/20 border-t-gold rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="bg-deep-black min-h-screen text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="mb-12 pb-8 border-b border-gold/10">
          <p className="section-label text-gold mb-2">Client Portal</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white">
            Welcome, {user?.first_name || user?.username || ''}
          </h1>
        </div>

        <div className="grid lg:grid-cols-4 gap-10">

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card-bg border border-gold/10 sticky top-28">
              <nav className="flex flex-col">
                {[
                  { icon: User,     label: 'Personal Details', href: '/profile'  },
                  { icon: Heart,    label: 'Saved Watches',    href: '/wishlist' },
                  { icon: Package,  label: 'My Orders',        href: null         },
                ].map(({ icon: Icon, label, href }) => (
                  href ? (
                    <Link key={label} to={href} className={`flex items-center gap-3 px-5 py-4 border-b border-gold/5 section-label transition-colors ${
                      href === '/profile' ? 'text-gold border-l-2 border-l-gold bg-gold/5' : 'text-white/40 hover:text-gold hover:bg-white/2'
                    }`}>
                      <Icon className="w-4 h-4" /> {label}
                    </Link>
                  ) : (
                    <button key={label} className="flex items-center gap-3 px-5 py-4 border-b border-gold/5 section-label text-white/40 hover:text-gold hover:bg-white/2 transition-colors text-left">
                      <Icon className="w-4 h-4" /> {label}
                    </button>
                  )
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-5 py-4 section-label text-white/30 hover:text-red-400 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3 space-y-8">

            {/* Alert */}
            <AnimatePresence>
              {message.text && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex items-center gap-3 px-5 py-4 text-sm border ${
                    message.type === 'success'
                      ? 'border-gold/30 bg-gold/5 text-gold'
                      : 'border-red-500/30 bg-red-500/5 text-red-400'
                  }`}
                >
                  {message.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  {message.text}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Profile Form */}
            <div className="bg-card-bg border border-gold/12 p-8 md:p-10 relative">
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/30" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/30" />

              <h2 className="font-serif text-xl text-white mb-7 pb-5 border-b border-gold/10">Profile Information</h2>

              <form onSubmit={handleProfileUpdate} className="space-y-7">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div>
                    <label className="section-label text-white/40 block mb-3">First Name</label>
                    <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required disabled={updating} className="input-gold" />
                  </div>
                  <div>
                    <label className="section-label text-white/40 block mb-3">Last Name</label>
                    <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required disabled={updating} className="input-gold" />
                  </div>
                  <div>
                    <label className="section-label text-white/40 block mb-3">Email Address</label>
                    <input type="email" value={user?.email || ''} disabled className="input-gold opacity-40 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="section-label text-white/40 block mb-3">Phone Number</label>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={updating} className="input-gold" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <button type="submit" disabled={updating} className="btn-luxury-solid disabled:opacity-50">
                  {updating ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>

            {/* Orders */}
            <div className="bg-card-bg border border-gold/12 p-8 md:p-10 relative">
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/30" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/30" />

              <h2 className="font-serif text-xl text-white mb-7 pb-5 border-b border-gold/10">Recent Acquisitions</h2>

              {ordersLoading ? (
                <div className="space-y-3">
                  {[1,2,3].map(s => <div key={s} className="h-14 bg-white/3 animate-pulse rounded" />)}
                </div>
              ) : orders.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-gold/10">
                        <th className="pb-4 section-label text-white/30">Order ID</th>
                        <th className="pb-4 section-label text-white/30">Date</th>
                        <th className="pb-4 section-label text-white/30">Status</th>
                        <th className="pb-4 section-label text-white/30 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-gold/5 hover:bg-white/2 transition-colors">
                          <td className="py-5 font-mono text-sm text-white/60">#ORD-{order.id}</td>
                          <td className="py-5 text-sm text-white/40">{order.created_at}</td>
                          <td className="py-5">
                            <span className={`section-label ${statusColor(order.status)}`}>{order.status}</span>
                          </td>
                          <td className="py-5 font-serif text-gold text-right">${order.total_price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-10 h-10 text-gold/20 mx-auto mb-5" />
                  <p className="text-white/35 text-sm mb-6">You haven't made any acquisitions yet.</p>
                  <Link to="/products" className="btn-luxury">Explore Collection</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

