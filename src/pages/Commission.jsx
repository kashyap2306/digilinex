import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import DashboardLayout from '../components/Dashboard/DashboardLayout';

// Static badge configuration (API-ready structure)
const BADGES = [
  {
    key: 'rising_star',
    name: 'Rising Star',
    referrals: 10,
    volume: 300,
    commissionRange: '25–30%',
    reward: 'Smartphone',
    rewardImage: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80'
  },
  {
    key: 'growth_champion',
    name: 'Growth Champion',
    referrals: 30,
    volume: 2000,
    commissionRange: '30–35%',
    reward: 'Laptop',
    rewardImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'
  },
  {
    key: 'elite_partner',
    name: 'Elite Partner',
    referrals: 100,
    volume: 10000,
    commissionRange: '35–40%',
    reward: 'Bullet Bike',
    rewardImage: 'https://images.unsplash.com/photo-1526178619490-4c6d0b0d8136?auto=format&fit=crop&w=900&q=80'
  },
  {
    key: 'legend_of_linex',
    name: 'Legend of Linex',
    referrals: 300,
    volume: 50000,
    commissionRange: '40–45%',
    reward: 'Car',
    rewardImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'
  }
];

// Simple confetti particles (no external library)
const ConfettiBurst = ({ show }) => {
  const colors = ['#06b6d4', '#a78bfa', '#22d3ee', '#f472b6', '#fde047'];
  const pieces = new Array(40).fill(0).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.3,
    color: colors[i % colors.length]
  }));
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 pointer-events-none z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {pieces.map((p) => (
            <motion.div key={p.id}
              className="absolute w-2 h-3 rounded-sm"
              style={{ left: `${p.left}%`, top: '-10px', backgroundColor: p.color }}
              initial={{ y: 0, rotate: 0, opacity: 1 }}
              animate={{ y: [0, 400, 600], rotate: [0, 180, 360], opacity: [1, 1, 0] }}
              transition={{ duration: 1.6 + p.delay, ease: 'easeOut' }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const GradientGlowCard = ({ children, className = '' }) => (
  <div className={`relative rounded-2xl p-4 sm:p-6 bg-white/10 dark:bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 ${className}`}>
    <div className="absolute inset-0 rounded-2xl pointer-events-none"
      style={{
        boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 10px 30px rgba(167,139,250,0.15), inset 0 0 30px rgba(34,211,238,0.08)'
      }}
    />
    {children}
  </div>
);

const ProgressBar = ({ label, value, target, colorFrom = '#06b6d4', colorTo = '#a78bfa' }) => {
  const pct = Math.min(100, Math.round(((value || 0) / (target || 1)) * 100));
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs text-gray-300">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-3 rounded-full bg-white/10 border border-white/10 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            backgroundImage: `linear-gradient(90deg, ${colorFrom}, ${colorTo})`,
            boxShadow: '0 8px 20px rgba(6,182,212,0.25)'
          }}
        />
      </div>
    </div>
  );
};

const CircularProgress = ({ value = 0, max = 45 }) => {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  const size = 80;
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  return (
    <div className="relative w-20 h-20">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.15)" strokeWidth={stroke} fill="none" />
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#grad1)"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-semibold">{value}%</div>
          <div className="text-[10px] text-gray-300">of 45%</div>
        </div>
      </div>
    </div>
  );
};

const Commission = () => {
  const { addNotification, shareContent, formatCurrency } = useApp();

  const { currentUser } = useAuth();

  // Live user stats from Firestore (users collection)
  const [stats, setStats] = useState({
    referrals: 0,
    volume: 0, // USD equivalent
    commissionPercent: 0
  });

  // Last achieved badge (optional persisted)
  const [lastAchievedKey, setLastAchievedKey] = useState(() => localStorage.getItem('dl_last_badge') || null);
  const [confetti, setConfetti] = useState(false);

  const achievement = useMemo(() => {
    // Compute badge statuses
    const statuses = BADGES.map((b) => {
      const referralsDone = stats.referrals >= b.referrals;
      const volumeDone = stats.volume >= b.volume;
      const achieved = referralsDone && volumeDone;
      const inProgress = !achieved && (stats.referrals > 0 || stats.volume > 0);
      return { ...b, achieved, inProgress, referralsDone, volumeDone };
    });
    const current = [...statuses].reverse().find(b => b.achieved) || null;
    const next = statuses.find(b => !b.achieved) || null;
    return { statuses, current, next };
  }, [stats]);

  // Bind to user document for live updates (referralCount, totalSpent, commissionRate)
  useEffect(() => {
    if (!currentUser) return;
    const userRef = doc(db, 'users', currentUser.uid);
    const unsub = onSnapshot(userRef, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        const referrals = Number(data.referralCount || data.totalReferrals || 0);
        const volume = Number(data.totalSpent || 0);
        const commissionPercent = Number(data.commissionRate || 0);
        setStats({ referrals, volume, commissionPercent });
      }
    });
    return () => unsub();
  }, [currentUser]);

  useEffect(() => {
    if (achievement.current && achievement.current.key !== lastAchievedKey) {
      setLastAchievedKey(achievement.current.key);
      localStorage.setItem('dl_last_badge', achievement.current.key);
      setConfetti(true);
      const title = 'Badge Unlocked!';
      const message = `You unlocked ${achievement.current.name}. Keep it up!`;
      addNotification({ type: 'success', title, message, duration: 5000 });
      // stop confetti after a moment
      const t = setTimeout(() => setConfetti(false), 2200);
      return () => clearTimeout(t);
    }
  }, [achievement.current, lastAchievedKey, addNotification]);

  const handleShareBadge = async (badge) => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://digilinex.com';
    await shareContent({
      title: `I unlocked ${badge.name} on DigiLinex!`,
      text: `Referrals ${badge.referrals} • Volume ${formatCurrency(badge.volume, 'USD')} • Commission ${badge.commissionRange}`,
      url
    });
    addNotification({ type: 'success', title: 'Shared!', message: 'Your badge was shared.' });
  };
  const isStarterOnly = stats.referrals === 0 && stats.volume === 0;

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 text-white">
        {/* Hero Header */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">Commission & Rewards</h1>
          <p className="mt-2 text-sm text-gray-300">Track your referrals and volume to unlock premium rewards and higher commissions.</p>
        </motion.div>

        {/* Top Summary Bar */}
        <GradientGlowCard className="mb-6 sm:mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-6 items-center">
            <div>
              <p className="text-xs uppercase text-cyan-300/80 tracking-wider">Current Badge</p>
              <p className="text-base sm:text-lg font-semibold">{isStarterOnly ? 'Starter' : (achievement.current ? `${achievement.current.name}` : '—')}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-cyan-300/80 tracking-wider">Total Referrals</p>
              <p className="text-base sm:text-lg font-semibold">{stats.referrals}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-cyan-300/80 tracking-wider">Total Volume</p>
              <p className="text-base sm:text-lg font-semibold">{formatCurrency(stats.volume, 'USD')}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-cyan-300/80 tracking-wider">Current Commission %</p>
              <p className="text-base sm:text-lg font-semibold">{stats.commissionPercent}%</p>
            </div>
            <div className="flex items-center justify-end">
              <CircularProgress value={stats.commissionPercent} max={45} />
            </div>
          </div>
        </GradientGlowCard>

        {/* Optional: Next Milestone */}
        {achievement.next && !isStarterOnly && (
          <GradientGlowCard className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div>
                  <p className="text-sm text-gray-300">Next Milestone</p>
                  <p className="text-base sm:text-lg font-semibold">{achievement.next.name}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <ProgressBar label={`Referrals (${stats.referrals}/${achievement.next.referrals})`} value={stats.referrals} target={achievement.next.referrals} />
                <ProgressBar label={`Volume (${formatCurrency(stats.volume, 'USD')}/${formatCurrency(achievement.next.volume, 'USD')})`} value={stats.volume} target={achievement.next.volume} colorFrom="#a78bfa" colorTo="#22d3ee" />
              </div>
            </div>
          </GradientGlowCard>
        )}

        {/* Badge Grid (always visible) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {achievement.statuses.map((badge, idx) => {
            const status = badge.achieved ? 'Achieved' : badge.inProgress ? 'In Progress' : 'Locked';
            const statusColor = badge.achieved ? 'text-emerald-300' : badge.inProgress ? 'text-yellow-300' : 'text-gray-300';
            const glowActive = badge.achieved;
            const progressPctRef = Math.min(100, Math.round(((stats.referrals || 0) / (badge.referrals || 1)) * 100));
            const progressPctVol = Math.min(100, Math.round(((stats.volume || 0) / (badge.volume || 1)) * 100));
            const notStartedForBadge = progressPctRef === 0 && progressPctVol === 0;
            return (
              <motion.div key={badge.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: idx * 0.05 }} className="group">
              <GradientGlowCard className={`${glowActive ? 'ring-2 ring-emerald-400/60' : ''} ${notStartedForBadge ? 'opacity-50' : ''} hover:ring-2 hover:ring-cyan-400/40`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="text-lg font-semibold">{badge.name}</p>
                      <p className="text-xs text-gray-300">Commission {badge.commissionRange}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-lg bg-white/10 border border-white/10 ${statusColor}`}>{status}</span>
                </div>

                {/* Reward image */}
                <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                  <motion.img
                    src={badge.rewardImage}
                    alt={`${badge.reward} image`}
                    className="w-full h-32 sm:h-40 object-cover"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>

                <div className="mt-4 space-y-3">
                  <div className="text-sm text-gray-200">Requirement</div>
                  <div className="grid grid-cols-2 gap-3">
                    <ProgressBar label={`Referrals (${Math.min(stats.referrals, badge.referrals)}/${badge.referrals})`} value={stats.referrals} target={badge.referrals} />
                    <ProgressBar label={`Volume (${formatCurrency(Math.min(stats.volume, badge.volume), 'USD')}/${formatCurrency(badge.volume, 'USD')})`} value={stats.volume} target={badge.volume} colorFrom="#a78bfa" colorTo="#22d3ee" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm text-gray-300">Reward: <span className="font-medium text-white">{badge.reward}</span></div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleShareBadge(badge)}
                      className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs shadow-lg active:scale-[0.98]"
                    >Share</button>
                    <button
                      onClick={() => addNotification({ type: 'info', title: 'Details', message: `${badge.name}: ${badge.commissionRange}` })}
                      className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs shadow-lg active:scale-[0.98]"
                    >Details</button>
                  </div>
                </div>

                {/* Soft glow animation on achieved */}
                <AnimatePresence>
                  {badge.achieved && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.25 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, repeat: Infinity, repeatType: 'mirror' }}
                      className="absolute inset-0 rounded-2xl"
                      style={{ background: 'radial-gradient(120px circle at 10% 10%, rgba(34,211,238,0.12), transparent 60%), radial-gradient(160px circle at 90% 80%, rgba(167,139,250,0.12), transparent 60%)' }}
                    />
                  )}
                </AnimatePresence>
              </GradientGlowCard>
              </motion.div>
            );
          })}
        </div>

        {/* Starter label for users without progress */}
        {isStarterOnly && (
          <div className="mt-6 text-center text-sm text-gray-300">
            You are currently at the Starter rank. Begin referring and generating volume to unlock badges.
          </div>
        )}
      </div>

      {/* Confetti overlay when badge unlocks */}
      <ConfettiBurst show={confetti} />
    </DashboardLayout>
  );
};

export default Commission;