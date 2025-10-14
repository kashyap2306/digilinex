import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import { getDigitalProducts, createOrderWithDetails } from '../firebase/firestore';
import { db } from '../firebase/config';
import { collection, addDoc, doc, getDoc, query, where, getDocs, updateDoc, serverTimestamp, increment } from 'firebase/firestore';
import PurchaseModal from '../components/Products/PurchaseModal';
import { MagnifyingGlassIcon, FunnelIcon, ShareIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline';

const INR_PER_USDT = 83.0;

const gradientBg = 'bg-gradient-to-br from-[#0b1220] via-[#0e1830] to-[#0b1220]';

const sampleProducts = [
  { id: 'ebook-mastery', title: 'Ebook Mastery Pack', description: 'Create, publish, and sell ebooks with templates and strategies.', category: 'Education', priceInInr: 499 },
  { id: 'youtube-growth-2025', title: 'YouTube Growth Bundle (2025 Edition)', description: 'Thumbnails, scripts, hooks, and analytics workflows to scale your channel.', category: 'Creator', priceInInr: 999 },
  { id: 'viral-reel-50000', title: '50,000 Viral Reel Bundle', description: 'Ready-to-use captions, viral audio curation, and content ideas.', category: 'Social', priceInInr: 599 },
  { id: 'instagram-branding', title: 'Instagram Branding Toolkit', description: 'Brand system, presets, carousel layouts, and bio optimization.', category: 'Social', priceInInr: 799 },
  { id: 'ai-tools-mastercourse', title: 'AI Tools Mastercourse', description: 'Prompt engineering, workflow automation, and monetization tactics.', category: 'Education', priceInInr: 1299 },
  { id: 'digital-marketing-pro', title: 'Digital Marketing Crash Course (Pro)', description: 'Performance marketing, SEO, content systems, and growth loops.', category: 'Business', priceInInr: 1499 },
  { id: 'canva-mega-pack', title: 'Canva Template Mega Pack (10,000+)', description: 'Social posts, stories, presentations, and ad creatives.', category: 'Design', priceInInr: 699 },
  { id: 'creator-starter-pack', title: 'Content Creator Starter Pack', description: 'Hooks, scripts, content plans, monetization fundamentals.', category: 'Creator', priceInInr: 999 },
  { id: 'ecommerce-launch-kit', title: 'Ecommerce Launch Kit', description: 'Store setup, product pages, ads, and retargeting funnels.', category: 'Business', priceInInr: 1199 },
  { id: 'influencer-accelerator', title: 'Influencer Business Accelerator', description: 'Brand deals, pitch templates, media kit, and pricing strategies.', category: 'Creator', priceInInr: 1999 },
];

function formatInr(n) {
  return `₹${Number(n || 0).toLocaleString('en-IN')}`;
}

function toUsdt(inr) {
  return (inr / INR_PER_USDT);
}

export default function MoreDigitalProducts() {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [filterPrice, setFilterPrice] = useState('all');
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAffiliate, setIsAffiliate] = useState(false);
  const [referralCode, setReferralCode] = useState('');
  const [userReferralCode, setUserReferralCode] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) setReferralCode(ref);
  }, []);

  useEffect(() => {
    let active = true;
    const run = async () => {
      setLoading(true);
      try {
        // Fetch products from Firestore; fall back to sample list if empty
        const res = await getDigitalProducts();
        let list = [];
        if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
          list = res.data.map((p) => ({
            id: p.id || p.productId || p.slug || p.title?.toLowerCase().replace(/\s+/g, '-'),
            title: p.title || 'Untitled',
            description: p.description || '',
            category: p.category || 'General',
            priceInInr: typeof p.priceInInr === 'number' ? p.priceInInr : (typeof p.price === 'number' ? Math.round(p.price * INR_PER_USDT) : 999),
            stock: typeof p.stock === 'number' ? p.stock : 100,
          }));
        } else {
          list = sampleProducts.map((p) => ({ ...p, stock: 100 }));
        }
        if (!active) return;
        setProducts(list);
      } finally {
        if (active) setLoading(false);
      }
    };
    run();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const run = async () => {
      if (!currentUser?.uid) return;
      try {
        const userRef = doc(db, 'users', currentUser.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          const data = snap.data();
          const code = data.referralCode || currentUser.uid.substring(0, 8).toUpperCase();
          setUserReferralCode(code);
          const aff = data.affiliateStatus === 'approved' || data.isAffiliateApproved === true;
          setIsAffiliate(!!aff);
        }
      } catch (e) {
        // silently ignore
      }
    };
    run();
  }, [currentUser?.uid]);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ['all', ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }
    if (filterCat !== 'all') {
      list = list.filter((p) => (p.category || '').toLowerCase() === filterCat.toLowerCase());
    }
    if (filterPrice !== 'all') {
      list = list.filter((p) => {
        const price = p.priceInInr || 0;
        switch (filterPrice) {
          case 'lt700': return price < 700;
          case '700to1200': return price >= 700 && price <= 1200;
          case 'gt1200': return price > 1200;
          default: return true;
        }
      });
    }
    return list;
  }, [products, search, filterCat, filterPrice]);

  const handleBuy = (product) => {
    setSelectedProduct(product);
    setPurchaseOpen(true);
  };

  const findAffiliateByCode = async (code) => {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('referralCode', '==', code));
      const snap = await getDocs(q);
      if (snap.empty) return null;
      const docSnap = snap.docs[0];
      return { id: docSnap.id, ...docSnap.data() };
    } catch (e) {
      return null;
    }
  };

  const recordTransaction = async ({ userId, amountInInr, currency, type, reason, category, paymentMethod, relatedOrderId }) => {
    const txnRef = collection(db, 'transactions');
    await addDoc(txnRef, {
      transactionId: `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      userId,
      amount: amountInInr,
      type,
      reason,
      category,
      status: 'completed',
      currency,
      paymentMethod,
      relatedOrderId: relatedOrderId || null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdBy: userId,
    });
  };

  const notify = async (userId, title, message) => {
    try {
      await addDoc(collection(db, 'notifications'), {
        userId,
        title,
        message,
        read: false,
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      // ignore
    }
  };

  const handleConfirmPurchase = async (method) => {
    if (!currentUser?.uid || !selectedProduct) return;
    const buyerId = currentUser.uid;
    const inrAmount = selectedProduct.priceInInr;
    const currency = method === 'usdt' ? 'USDT' : 'INR';
    const paymentMethod = method === 'usdt' ? 'crypto' : (method === 'wallet' ? 'wallet' : 'card');
    try {
      // Update buyer wallet if paying via wallet/usdt
      if (method === 'wallet' || method === 'usdt') {
        const userRef = doc(db, 'users', buyerId);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          const data = userSnap.data();
          const wallet = data.wallet || {};
          if (method === 'wallet') {
            const bal = Number(wallet.inrBalance || 0);
            if (bal < inrAmount) {
              addNotification('Insufficient INR wallet balance', 'error');
              return;
            }
            await updateDoc(userRef, { 'wallet.inrBalance': bal - inrAmount });
          } else {
            const requiredUsdt = toUsdt(inrAmount);
            const balU = Number(wallet.usdtBalance || 0);
            if (balU < requiredUsdt) {
              addNotification('Insufficient USDT balance', 'error');
              return;
            }
            await updateDoc(userRef, { 'wallet.usdtBalance': balU - requiredUsdt });
          }
        }
      }

      // Determine referral
      let referrerId = null;
      if (referralCode) {
        const aff = await findAffiliateByCode(referralCode);
        if (aff && (aff.affiliateStatus === 'approved' || aff.isAffiliateApproved)) {
          referrerId = aff.id;
        }
      }

      // Create order
      const orderData = {
        userId: buyerId,
        sellerId: buyerId, // platform seller unknown; assign buyer for rules
        items: [{ type: 'digital_product', digitalProductId: selectedProduct.id, title: selectedProduct.title, price: inrAmount, quantity: 1 }],
        subtotal: inrAmount,
        taxes: 0,
        totalAmount: inrAmount,
        commission: 0,
        commissionPercentage: 0,
        sellerEarnings: 0,
        paymentMethod,
        paymentStatus: 'completed',
        referralCode: referralCode || null,
        referrerId: referrerId || null,
      };
      const orderRes = await createOrderWithDetails(orderData);
      const orderId = orderRes?.id;

      // Record purchase transaction
      await recordTransaction({ userId: buyerId, amountInInr: inrAmount, currency, type: 'debit', reason: selectedProduct.title, category: 'purchase', paymentMethod, relatedOrderId: orderId });

      // Handle affiliate commission if applicable (60%)
      if (referrerId) {
        const commissionInInr = Math.round(inrAmount * 0.6);
        const refUserRef = doc(db, 'users', referrerId);
        try {
          await updateDoc(refUserRef, { 'wallet.inrBalance': increment(commissionInInr), 'wallet.totalEarningsInr': increment(commissionInInr) });
        } catch (e) {
          // ignore
        }
        await recordTransaction({ userId: referrerId, amountInInr: commissionInInr, currency: 'INR', type: 'credit', reason: `Commission: ${selectedProduct.title}`, category: 'commission', paymentMethod: 'wallet', relatedOrderId: orderId });
        await notify(referrerId, 'Commission Earned', `You earned ${formatInr(commissionInInr)} commission from a product sale.`);
        addNotification('Commission credited to affiliate wallet', 'success');
      }

      addNotification('Purchase completed successfully', 'success');
      setPurchaseOpen(false);
    } catch (e) {
      console.error(e);
      addNotification('Failed to complete purchase', 'error');
    }
  };

  const shareProductLink = async (productId) => {
    const origin = window.location.origin;
    const url = `${origin}/more-digital-products?ref=${userReferralCode}`;
    try {
      await navigator.clipboard.writeText(url);
      addNotification('Share link copied to clipboard', 'success');
    } catch (e) {
      addNotification('Unable to copy link', 'error');
    }
  };

  return (
    <DashboardLayout>
      <div className={`min-h-screen ${gradientBg} text-white`}> 
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">More Digital Products</h1>
              <p className="mt-2 text-gray-300">Explore powerful digital bundles and tools to grow your brand, content, and income.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative w-full sm:w-80">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products"
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>
              <div className="flex gap-3">
                <div className="relative">
                  <FunnelIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} className="pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-purple-400">
                    {categories.map((c) => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>)}
                  </select>
                </div>
                <select value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)} className="px-4 py-2 rounded-xl bg-black/40 border border-white/10 focus:border-blue-400">
                  <option value="all">All Prices</option>
                  <option value="lt700">Below ₹700</option>
                  <option value="700to1200">₹700–₹1200</option>
                  <option value="gt1200">Above ₹1200</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="py-16 text-gray-400">Loading products…</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
              {filtered.map((p) => (
                <motion.div key={p.id}
                  className="relative rounded-2xl p-5 bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all shadow-xl hover:shadow-cyan-500/20"
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border border-cyan-400/30 flex items-center justify-center">
                      <CurrencyRupeeIcon className="w-6 h-6 text-cyan-300" />
                    </div>
                    {isAffiliate && (
                      <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/20">Earn 60% commission on resale</span>
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-300 mt-1">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <div className="text-white font-bold">{formatInr(p.priceInInr)} <span className="text-xs text-gray-400">/ {toUsdt(p.priceInInr).toFixed(2)} USDT</span></div>
                      <div className="text-xs text-gray-400">{p.category}</div>
                    </div>
                    <div className="flex gap-2">
                      {isAffiliate && (
                        <button onClick={() => shareProductLink(p.id)} className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs flex items-center gap-1 shadow-lg active:scale-[0.98]">
                          <ShareIcon className="w-4 h-4" /> Share Link
                        </button>
                      )}
                      <button onClick={() => handleBuy(p)} className="px-3 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-sm shadow-lg active:scale-[0.98]">Buy Now</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {purchaseOpen && selectedProduct && (
          <PurchaseModal
            product={selectedProduct}
            onClose={() => setPurchaseOpen(false)}
            onConfirm={handleConfirmPurchase}
          />
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}