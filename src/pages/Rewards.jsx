import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { db } from '../firebase/config';
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore';

// Feature flags / constants
const WITHDRAW_ACTIVE = false;
const DAILY_REWARD_AMOUNT = 10; // DLX
const STAKING_APR = 0.12; // 12% APR

// Helpers
const formatDate = (ts) => {
  try {
    const d = ts?.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return '—';
  }
};

const formatDLX = (n) => {
  if (typeof n !== 'number') return '0.00';
  return n.toFixed(2);
};

export default function Rewards() {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();

  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [stakeAmount, setStakeAmount] = useState('');
  const [stakePeriod, setStakePeriod] = useState(30); // days

  const [rewards, setRewards] = useState([]); // reward docs
  const [withdrawals, setWithdrawals] = useState([]); // withdrawal docs
  const [stakes, setStakes] = useState([]); // stake docs

  // Derived values
  const totalEarned = useMemo(() => rewards.reduce((s, r) => s + (r.amount || 0), 0), [rewards]);
  const totalWithdrawn = useMemo(() => withdrawals.reduce((s, w) => s + (w.amount || 0), 0), [withdrawals]);
  const availableBalance = Math.max(0, totalEarned - totalWithdrawn);
  const latestDaily = useMemo(() => rewards.filter(r => (r.type || '').toLowerCase() === 'daily')[0], [rewards]);
  const canClaimToday = useMemo(() => {
    if (!latestDaily?.createdAt) return true;
    const last = latestDaily.createdAt?.toDate?.() ? latestDaily.createdAt.toDate() : new Date(latestDaily.createdAt);
    return new Date(last).toDateString() !== new Date().toDateString();
  }, [latestDaily]);

  const totalStaked = useMemo(() => stakes.filter(s => (s.status || 'active') === 'active').reduce((sum, s) => sum + (s.amount || 0), 0), [stakes]);
  const potentialEarnings = useMemo(() => {
    // Simple APR prorated by selected period
    const periodYearFraction = stakePeriod / 365;
    return totalStaked * STAKING_APR * periodYearFraction;
  }, [totalStaked, stakePeriod]);

  useEffect(() => {
    if (!currentUser?.uid) return;

    setLoading(true);

    const rewardsQ = query(
      collection(db, 'rewards'),
      where('userId', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );
    const withdrawalsQ = query(
      collection(db, 'withdrawals'),
      where('userId', '==', currentUser.uid),
      orderBy('createdAt', 'desc')
    );
    const stakesQ = query(
      collection(db, 'stakes'),
      where('userId', '==', currentUser.uid),
      orderBy('stakedAt', 'desc')
    );

    const unsubRewards = onSnapshot(rewardsQ, (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setRewards(list);
    });
    const unsubWithdrawals = onSnapshot(withdrawalsQ, (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setWithdrawals(list);
    });
    const unsubStakes = onSnapshot(stakesQ, (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setStakes(list);
    });

    setLoading(false);
    return () => {
      unsubRewards();
      unsubWithdrawals();
      unsubStakes();
    };
  }, [currentUser?.uid]);

  const handleClaimDaily = async () => {
    if (!canClaimToday || claiming) return;
    try {
      setClaiming(true);
      await addDoc(collection(db, 'rewards'), {
        userId: currentUser.uid,
        type: 'daily',
        amount: DAILY_REWARD_AMOUNT,
        status: 'completed',
        description: 'Daily login bonus',
        createdAt: serverTimestamp()
      });
      addNotification(`Claimed ${DAILY_REWARD_AMOUNT} DLX!`, 'success');
    } catch (e) {
      console.error(e);
      addNotification('Failed to claim daily reward', 'error');
    } finally {
      setClaiming(false);
    }
  };

  const handleRequestWithdrawal = async () => {
    const amt = parseFloat(withdrawAmount);
    if (WITHDRAW_ACTIVE !== true) return; // gated
    if (!amt || amt <= 0 || amt > availableBalance) return;
    try {
      await addDoc(collection(db, 'withdrawals'), {
        userId: currentUser.uid,
        amount: amt,
        status: 'pending',
        method: 'wallet',
        createdAt: serverTimestamp()
      });
      addNotification(`Withdrawal request ${amt.toFixed(2)} DLX submitted`, 'success');
      setWithdrawAmount('');
    } catch (e) {
      console.error(e);
      addNotification('Failed to submit withdrawal', 'error');
    }
  };

  const handleStake = async () => {
    const amt = parseFloat(stakeAmount);
    if (!amt || amt <= 0) return;
    try {
      await addDoc(collection(db, 'stakes'), {
        userId: currentUser.uid,
        amount: amt,
        status: 'active',
        stakedAt: serverTimestamp(),
        periodDays: stakePeriod
      });
      addNotification(`Staked ${amt.toFixed(2)} DLX for ${stakePeriod} days`, 'success');
      setStakeAmount('');
    } catch (e) {
      console.error(e);
      addNotification('Failed to stake', 'error');
    }
  };

  const handleUnstake = async (stake) => {
    try {
      await updateDoc(doc(db, 'stakes', stake.id), { status: 'unstaking', unstakeAt: serverTimestamp() });
      addNotification('Unstake initiated', 'info');
    } catch (e) {
      console.error(e);
      addNotification('Failed to unstake', 'error');
    }
  };

  // History controls
  const [typeFilter, setTypeFilter] = useState('all'); // all | daily | referral | staking
  const [statusFilter, setStatusFilter] = useState('all'); // all | completed | pending | failed
  const [sortBy, setSortBy] = useState('date_desc'); // date_desc | date_asc | amount_desc | amount_asc

  const filteredRewards = useMemo(() => {
    let list = [...rewards];
    if (typeFilter !== 'all') list = list.filter(r => (r.type || '').toLowerCase() === typeFilter);
    if (statusFilter !== 'all') list = list.filter(r => (r.status || '').toLowerCase() === statusFilter);
    switch (sortBy) {
      case 'date_asc':
        list.sort((a, b) => (a.createdAt?.toMillis?.() ? a.createdAt.toMillis() : +new Date(a.createdAt)) - (b.createdAt?.toMillis?.() ? b.createdAt.toMillis() : +new Date(b.createdAt)));
        break;
      case 'amount_asc':
        list.sort((a, b) => (a.amount || 0) - (b.amount || 0));
        break;
      case 'amount_desc':
        list.sort((a, b) => (b.amount || 0) - (a.amount || 0));
        break;
      default:
        list.sort((a, b) => (b.createdAt?.toMillis?.() ? b.createdAt.toMillis() : +new Date(b.createdAt)) - (a.createdAt?.toMillis?.() ? a.createdAt.toMillis() : +new Date(a.createdAt)));
    }
    return list;
  }, [rewards, typeFilter, statusFilter, sortBy]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
          <span className="ml-3 text-gray-400">Loading rewards...</span>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div
        className="min-h-screen relative text-white"
        style={{
          background: 'linear-gradient(135deg, #101a40 0%, #1b2c7a 100%)',
          backgroundColor: '#0a0d1c'
        }}
      >
        {/* Animated Background Elements */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(800px circle at 50% 20%, rgba(149, 94, 255, 0.18), transparent 60%)'
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(32,48,112,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(32,48,112,0.06)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/30 rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ y: [0, -16, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}

        <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">Rewards</h1>
              <p className="text-sm text-gray-400">Premium interactive dashboard for DLX rewards, staking, and history</p>
            </div>
          </div>

          {/* Overview cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {/* Available Balance */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-[1px] bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-purple-600/30">
              <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-400">Available</div>
                    <div className="text-3xl font-bold text-cyan-300">{formatDLX(availableBalance)} DLX</div>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white">$</div>
                </div>
              </div>
            </motion.div>

            {/* Total Earned */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-[1px] bg-gradient-to-br from-green-500/30 via-blue-500/20 to-purple-600/30">
              <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
                <div className="text-xs text-gray-400">Total Earned</div>
                <div className="text-3xl font-bold text-green-300">{formatDLX(totalEarned)} DLX</div>
              </div>
            </motion.div>

            {/* Total Withdrawn */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/30 via-blue-500/20 to-cyan-600/30">
              <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
                <div className="text-xs text-gray-400">Total Withdrawn</div>
                <div className="text-3xl font-bold text-purple-300">{formatDLX(totalWithdrawn)} DLX</div>
              </div>
            </motion.div>
          </div>

          {/* Daily Reward + Withdraw */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Daily Reward */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-[1px] bg-gradient-to-br from-yellow-500/30 via-orange-500/20 to-pink-600/30">
              <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">Daily Reward</h3>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white">★</div>
                </div>
                <div className="text-4xl font-extrabold text-yellow-300 mb-1">{DAILY_REWARD_AMOUNT} DLX</div>
                <div className="text-xs text-gray-400 mb-4">Login bonus</div>
                <button
                  onClick={handleClaimDaily}
                  disabled={!canClaimToday || claiming}
                  className={`w-full px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium shadow-lg transition-transform ${canClaimToday ? 'hover:scale-[1.03] active:scale-[0.98]' : 'opacity-50 cursor-not-allowed'}`}
                >
                  {claiming ? 'Claiming…' : canClaimToday ? 'Claim Now' : 'Already Claimed Today'}
                </button>
                <div className="mt-3 text-xs text-gray-400">Available: {formatDLX(availableBalance)} DLX</div>
              </div>
            </motion.div>

            {/* Withdraw */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/30 via-blue-500/20 to-cyan-600/30">
              <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">Withdraw</h3>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white">⇩</div>
                </div>
                <label className="block text-xs text-gray-400 mb-2">Amount (DLX)</label>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  disabled={!WITHDRAW_ACTIVE}
                  placeholder={WITHDRAW_ACTIVE ? 'Enter amount' : 'Withdrawals coming soon'}
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/60 border border-gray-700/60 text-white placeholder-gray-400"
                />
                <div className="mt-2 text-xs text-gray-400">Available: {formatDLX(availableBalance)} DLX</div>
                <button
                  onClick={handleRequestWithdrawal}
                  disabled={!WITHDRAW_ACTIVE}
                  className={`mt-3 w-full px-4 py-3 rounded-xl ${WITHDRAW_ACTIVE ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:scale-[1.03]' : 'bg-white/10 text.white cursor-not-allowed'} font-medium shadow-lg transition-transform`}
                >
                  {WITHDRAW_ACTIVE ? 'Request Withdrawal' : 'Coming Soon'}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Staking */}
          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-purple-600/30 mb-6">
            <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Staking</h3>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items.center justify-center text-white">⛓</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <input
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="Amount to stake"
                  className="px-4 py-3 rounded-xl bg-gray-800/60 border border-gray-700/60 text-white placeholder-gray-400"
                />
                <select
                  value={stakePeriod}
                  onChange={(e) => setStakePeriod(Number(e.target.value))}
                  className="px-4 py-3 rounded-xl bg-gray-800/60 border border-gray-700/60 text-white"
                >
                  <option value={30}>30 days</option>
                  <option value={60}>60 days</option>
                  <option value={90}>90 days</option>
                </select>
                <button
                  onClick={handleStake}
                  className="px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium shadow-lg hover:scale-[1.03] transition-transform"
                >
                  Stake Now
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-gray-400">Staked</div>
                  <div className="text-2xl font-bold text-cyan-300">{formatDLX(totalStaked)} DLX</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">Potential Earnings</div>
                  <div className="text-2xl font-bold text-green-300">{formatDLX(potentialEarnings)} DLX</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">APR</div>
                  <div className="text-2xl font-bold text-purple-300">{(STAKING_APR * 100).toFixed(0)}%</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs text-gray-400 mb-2">Your Stakes</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <AnimatePresence>
                    {stakes.map((s) => (
                      <motion.div key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="rounded-xl bg-white/5 border border-white/10 p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-sm text-gray-300">{formatDLX(s.amount)} DLX • {s.periodDays} days</div>
                          <span className="text-xs px-2 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">{s.status || 'active'}</span>
                        </div>
                        <div className="text-xs text-gray-400">Staked: {formatDate(s.stakedAt)}</div>
                        {s.status === 'active' && (
                          <button onClick={() => handleUnstake(s)} className="mt-3 px-3 py-2 rounded-lg bg.white/10 text-white text-xs hover:scale-[1.02] transition">Unstake</button>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {stakes.length === 0 && (
                    <div className="text-xs text-gray-500">No stakes yet</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Rewards History */}
          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-purple-600/30">
            <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Rewards History</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full sm:w-auto">
                  <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
                    <option value="all">All Types</option>
                    <option value="daily">Daily</option>
                    <option value="referral">Referral</option>
                    <option value="staking">Staking</option>
                  </select>
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm">
                    <option value="date_desc">Newest</option>
                    <option value="date_asc">Oldest</option>
                    <option value="amount_desc">Amount ↓</option>
                    <option value="amount_asc">Amount ↑</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <AnimatePresence>
                  {filteredRewards.map((r) => (
                    <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="rounded-xl bg-white/5 border border.white/10 p-4 hover:bg-white/10 transition">
                      <div className="flex items-center justify-between mb-1">
                        <div className="text-sm text-gray-300 capitalize">{r.type}</div>
                        <span className={`text-xs px-2 py-1 rounded-full border ${r.status === 'completed' ? 'bg-green-500/10 text-green-300 border-green-500/20' : r.status === 'pending' ? 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20' : 'bg-red-500/10 text-red-300 border-red-500/20'}`}>{r.status || 'completed'}</span>
                      </div>
                      <div className="text-lg font-bold text-cyan-300">+{formatDLX(r.amount)} DLX</div>
                      <div className="text-xs text-gray-400">{formatDate(r.createdAt)}</div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {filteredRewards.length === 0 && (
                  <div className="text-xs text-gray-500">No rewards found</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}