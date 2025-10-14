import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { getUserOrders, getReferralOrders, listenOrderMessages, sendOrderMessage } from '../firebase/firestore';
import { db } from '../firebase/config';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';

// Lightweight helpers
const formatDate = (ts) => {
  try {
    const d = ts?.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return '—';
  }
};

const formatCurrency = (n) => {
  if (typeof n !== 'number') return '—';
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n);
  } catch {
    return `$${n.toFixed(2)}`;
  }
};

const statusStyles = {
  pending: { label: 'Pending', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30', ring: '#eab308' },
  'in-progress': { label: 'Running', badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30', ring: '#3b82f6' },
  completed: { label: 'Completed', badge: 'bg-green-500/20 text-green-300 border-green-500/30', ring: '#22c55e' },
};

const Tabs = ({ value, onChange, counts }) => (
  <motion.div
    className="inline-flex flex-wrap justify-center p-1 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl"
    animate={{ rotateY: value === 'my' ? 0 : 180 }}
    transition={{ type: 'spring', stiffness: 120, damping: 12 }}
    style={{ transformStyle: 'preserve-3d', perspective: 900 }}
  >
    <button
      onClick={() => onChange('my')}
      className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
        value === 'my' ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <span className="inline-block w-5 h-5 rounded-md bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md" />
      <span className="text-sm">My Orders</span> <span className="text-xs opacity-70">({counts.my})</span>
    </button>
    <button
      onClick={() => onChange('ref')}
      className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
        value === 'ref' ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <span className="inline-block w-5 h-5 rounded-md bg-gradient-to-br from-purple-600 to-pink-600 shadow-md" />
      <span className="text-sm">Referral Orders</span> <span className="text-xs opacity-70">({counts.ref})</span>
    </button>
  </motion.div>
);

const FiltersBar = ({ search, setSearch, status, setStatus, sort, setSort }) => (
  <div className="grid grid-cols-1 gap-3 w-full sm:grid-cols-2 md:grid-cols-3">
    <div className="relative">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by Order ID or Service Name"
        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500/40"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">⌘K</span>
    </div>
    <select
      value={status}
      onChange={(e) => setStatus(e.target.value)}
      className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white"
    >
      <option value="all">All Status</option>
      <option value="pending">Pending</option>
      <option value="in-progress">Running</option>
      <option value="completed">Completed</option>
    </select>
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white"
    >
      <option value="date_desc">Sort: Newest</option>
      <option value="date_asc">Sort: Oldest</option>
      <option value="status">Sort: Status</option>
      <option value="progress_desc">Sort: Progress ↓</option>
      <option value="progress_asc">Sort: Progress ↑</option>
    </select>
  </div>
);

const OrderCard = ({ order, currentUser }) => {
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState('');

  useEffect(() => {
    const res = listenOrderMessages(order.id, (msgs) => setMessages(msgs));
    return () => res?.unsubscribe && res.unsubscribe();
  }, [order.id]);

  const percent = Math.max(0, Math.min(100, order.progress ?? (order.status === 'completed' ? 100 : order.status === 'in-progress' ? 50 : 0)));
  const ringColor = statusStyles[order.status]?.ring || '#3b82f6';
  const daysElapsed = order.createdAt ? Math.floor((Date.now() - (order.createdAt?.toDate?.() ? order.createdAt.toDate().getTime() : new Date(order.createdAt).getTime())) / (1000 * 60 * 60 * 24)) : '—';

  const handleSend = async () => {
    const text = reply.trim();
    if (!text) return;
    await sendOrderMessage(order.id, { senderId: currentUser?.uid || 'user', senderRole: 'user', text });
    setReply('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="rounded-3xl p-[1px] bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-purple-600/30 hover:from-cyan-500/50 hover:to-purple-600/50"
    >
      <div className="rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg">
              <span className="text-sm font-bold">{(order.serviceName || 'S').slice(0, 1)}</span>
            </div>
            <div>
              <div className="text-white font-semibold">{order.serviceName}</div>
              <div className="text-xs text-gray-400">ID: {order.orderId}</div>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${statusStyles[order.status]?.badge || 'bg-gray-700/40 text-gray-300 border-gray-600/40'}`}>
            {statusStyles[order.status]?.label || order.status}
          </div>
        </div>

        {/* Progress */}
        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div className="flex items-center gap-4">
            <div
              className="relative w-20 h-20 rounded-full transition-[background] duration-700"
              style={{ background: `conic-gradient(${ringColor} ${percent * 3.6}deg, rgba(255,255,255,0.06) 0deg)` }}
            >
              <div className="absolute inset-2 rounded-full bg-black/60 border border-white/10 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">{Math.round(percent)}%</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Progress</div>
              <div className="text-white font-semibold">{Math.round(percent)}%</div>
              <div className="text-xs text-gray-400">Days elapsed: {daysElapsed}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 text-green-300 flex items-center justify-center border border-green-500/30">
              <span className="text-xs font-bold">$</span>
            </div>
            <div>
              <div className="text-xs text-gray-400">Amount</div>
              <div className="text-white font-semibold">{formatCurrency(order.totalAmount)}</div>
              <div className="text-xs text-gray-400">{formatDate(order.createdAt)}</div>
            </div>
          </div>
        </div>

        {/* Referral */}
        {order.referralInfo && (
          <div className="mb-4 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
            <p className="text-purple-300 text-sm font-medium">Referral Order</p>
            <p className="text-gray-300 text-xs">Referred by: {order.referralInfo.referrerName}</p>
          </div>
        )}

        {/* Messages */}
        <div className="space-y-3 mb-4">
          <AnimatePresence initial={false}>
            {messages.slice(-3).map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: msg.senderRole === 'admin' ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: msg.senderRole === 'admin' ? -10 : 10 }}
                transition={{ duration: 0.25 }}
                className={`max-w-[90%] p-3 rounded-2xl border ${msg.senderRole === 'admin' ? 'bg-blue-500/10 border-blue-500/30 text-blue-200' : 'bg-gray-700/50 border-gray-600/50 text-gray-200'}`}
              >
                <div className="text-xs opacity-70 mb-1">{msg.senderRole === 'admin' ? 'Admin' : 'You'}</div>
                <div className="text-sm">{msg.text}</div>
              </motion.div>
            ))}
          </AnimatePresence>
          {messages.length === 0 && (
            <div className="text-xs text-gray-400">No messages yet</div>
          )}
        </div>

        {/* Reply */}
        <div className="flex items-center gap-2">
          <input
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Write a reply to admin..."
            className="flex-1 px-4 py-2 rounded-xl bg-gray-800/60 border border-gray-700/60 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50"
          />
          <button
            onClick={handleSend}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium shadow-lg hover:shadow-cyan-500/30 transition-transform hover:scale-[1.03]"
          >
            Send
          </button>
        </div>

        {/* Mobile expand */}
        <div className="mt-4 lg:hidden">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="w-full px-4 py-2 rounded-xl bg-white/5 text-white text-sm"
          >
            {expanded ? 'Collapse' : 'Expand details'}
          </button>
          <AnimatePresence>{expanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="text-xs text-gray-400 mt-2">
              Customer: {order.customerName} • {order.customerEmail}
            </motion.div>
          )}</AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default function Orders() {
  const { currentUser } = useAuth();
  const [tab, setTab] = useState('my'); // 'my' | 'ref'
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('date_desc');
  const [orders, setOrders] = useState([]);
  const [refOrders, setRefOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    if (!currentUser?.uid) return;
    setLoading(true);
    // Real-time subscription for user's orders
    const q = query(
      collection(db, 'orders'),
      where('userId', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );
    const unsub = onSnapshot(q, (snap) => {
      const my = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setOrders(Array.isArray(my) ? my : []);
      setLoading(false);
    }, (err) => {
      console.error('Failed to subscribe to orders:', err);
      setLoading(false);
    });

    // One-time fetch for referral orders (can be upgraded to real-time later)
    (async () => {
      try {
        const ref = await getReferralOrders(currentUser.uid);
        setRefOrders(Array.isArray(ref) ? ref : []);
      } catch (e) {
        console.error('Failed to load referral orders:', e);
      }
    })();

    return () => unsub();
  }, [currentUser?.uid]);

  const data = tab === 'my' ? orders : refOrders;

  const filtered = useMemo(() => {
    let list = [...data];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((o) => (o.orderId || '').toLowerCase().includes(q) || (o.serviceName || '').toLowerCase().includes(q));
    }
    if (status !== 'all') {
      list = list.filter((o) => (o.status || '').toLowerCase() === status);
    }
    switch (sort) {
      case 'date_asc':
        list.sort((a, b) => (a.createdAt?.toMillis?.() ? a.createdAt.toMillis() : +new Date(a.createdAt)) - (b.createdAt?.toMillis?.() ? b.createdAt.toMillis() : +new Date(b.createdAt)));
        break;
      case 'status':
        list.sort((a, b) => (a.status || '').localeCompare(b.status || ''));
        break;
      case 'progress_asc':
        list.sort((a, b) => (a.progress ?? 0) - (b.progress ?? 0));
        break;
      case 'progress_desc':
        list.sort((a, b) => (b.progress ?? 0) - (a.progress ?? 0));
        break;
      default:
        list.sort((a, b) => (b.createdAt?.toMillis?.() ? b.createdAt.toMillis() : +new Date(b.createdAt)) - (a.createdAt?.toMillis?.() ? a.createdAt.toMillis() : +new Date(a.createdAt)));
    }
    return list;
  }, [data, search, status, sort]);

  const start = (page - 1) * itemsPerPage;
  const pageItems = filtered.slice(start, start + itemsPerPage);
  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));

  return (
    <DashboardLayout>
      <div
        className="min-h-screen relative text-white"
        style={{
          background:
            "linear-gradient(135deg, #101a40 0%, #1b2c7a 100%)",
          backgroundColor: '#0a0d1c'
        }}
      >
        {/* Animated Background Elements */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(800px circle at 50% 20%, rgba(149, 94, 255, 0.18), transparent 60%)"
          }}
        />
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(32,48,112,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(32,48,112,0.06)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">Orders</h1>
              <p className="text-sm text-gray-400">Premium interactive view with progress and chat</p>
            </div>
            <Tabs value={tab} onChange={setTab} counts={{ my: orders.length, ref: refOrders.length }} />
          </div>

          {/* Filters */}
          <div className="mb-6">
            <FiltersBar search={search} setSearch={setSearch} status={status} setStatus={setStatus} sort={sort} setSort={setSort} />
          </div>

          {/* Content */}
          {loading ? (
            <div className="flex items-center justify-center py-20 text-gray-400">Loading orders…</div>
          ) : pageItems.length === 0 ? (
            <div className="flex items-center justify-center py-20 text-gray-400">No orders found</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {pageItems.map((order) => (
                <OrderCard key={order.id} order={order} currentUser={currentUser} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && filtered.length > itemsPerPage && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 disabled:opacity-50 hover:scale-[1.02] transition"
              >
                Prev
              </button>
              <div className="text-sm text-gray-400">Page {page} / {totalPages}</div>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 disabled:opacity-50 hover:scale-[1.02] transition"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}