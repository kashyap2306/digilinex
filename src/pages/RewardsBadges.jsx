import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';

// Badge configuration – 4 ranks; only 3 rewards (no phone)
const BADGES = [
  { key: 'rising_star', name: 'Rising Star', referrals: 10, volume: 300, commissionRange: '25–30%', reward: '—', rewardImage: '' },
  { key: 'growth_champion', name: 'Growth Champion', referrals: 30, volume: 2000, commissionRange: '30–35%', reward: 'Laptop', rewardImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80' },
  { key: 'elite_partner', name: 'Elite Partner', referrals: 100, volume: 10000, commissionRange: '35–40%', reward: 'Bullet Bike', rewardImage: null },
  { key: 'legend_of_linex', name: 'Legend of Linex', referrals: 300, volume: 50000, commissionRange: '40–45%', reward: 'Car', rewardImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80' }
];

const ConfettiBurst = ({ show }) => {
  const colors = ['#06b6d4', '#a78bfa', '#22d3ee', '#f472b6', '#fde047'];
  const pieces = new Array(40).fill(0).map((_, i) => ({ id: i, left: Math.random() * 100, delay: Math.random() * 0.3, color: colors[i % colors.length] }));
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 pointer-events-none z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {pieces.map((p) => (
            <motion.div key={p.id} className="absolute w-2 h-3 rounded-sm" style={{ left: `${p.left}%`, top: '-10px', backgroundColor: p.color }} initial={{ y: 0, rotate: 0, opacity: 1 }} animate={{ y: [0, 400, 600], rotate: [0, 180, 360], opacity: [1, 1, 0] }} transition={{ duration: 1.6 + p.delay, ease: 'easeOut' }} />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const GradientGlowCard = ({ children, className = '' }) => (
  <div className={`relative rounded-2xl p-4 sm:p-6 bg-white/10 dark:bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 ${className}`}>
    <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 10px 30px rgba(167,139,250,0.15), inset 0 0 30px rgba(34,211,238,0.08)' }} />
    {children}
  </div>
);

const ProgressBar = ({ label, value, target, colorFrom = '#06b6d4', colorTo = '#a78bfa' }) => {
  const pct = Math.min(100, Math.round(((value || 0) / (target || 1)) * 100));
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs text-gray-300"><span>{label}</span><span>{pct}%</span></div>
      <div className="h-3 rounded-full bg-white/10 border border-white/10 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundImage: `linear-gradient(90deg, ${colorFrom}, ${colorTo})`, boxShadow: '0 8px 20px rgba(6,182,212,0.25)' }} />
      </div>
    </div>
  );
};

export default function RewardsBadges() {
  const { currentUser } = useAuth();
  const { addNotification, formatCurrency } = useApp();

  const [stats, setStats] = useState({ referrals: 0, volume: 0, commissionPercent: 0 });
  const [lastAchievedKey, setLastAchievedKey] = useState(() => localStorage.getItem('dl_last_badge_rewards') || null);
  const [confetti, setConfetti] = useState(false);

  const achievement = useMemo(() => {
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
      localStorage.setItem('dl_last_badge_rewards', achievement.current.key);
      setConfetti(true);
      addNotification({ type: 'success', title: 'Badge Unlocked!', message: `You unlocked ${achievement.current.name}.` });
      const t = setTimeout(() => setConfetti(false), 2200);
      return () => clearTimeout(t);
    }
  }, [achievement.current, lastAchievedKey, addNotification]);

  const isStarterOnly = stats.referrals === 0 && stats.volume === 0;

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 text-white">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">Rewards by Rank</h1>
          <p className="mt-2 text-sm text-gray-300">Unlock premium rewards by growing your referrals and volume.</p>
        </motion.div>

        {/* Summary */}
        <GradientGlowCard className="mb-6 sm:mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-center">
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
              <p className="text-xs uppercase text-cyan-300/80 tracking-wider">Commission %</p>
              <p className="text-base sm:text-lg font-semibold">{stats.commissionPercent}%</p>
            </div>
          </div>
        </GradientGlowCard>

        {/* Badges grid – always visible */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {achievement.statuses.map((badge, idx) => {
            const status = badge.achieved ? 'Achieved' : badge.inProgress ? 'In Progress' : 'Locked';
            const statusColor = badge.achieved ? 'text-emerald-300' : badge.inProgress ? 'text-yellow-300' : 'text-gray-300';
            const glowActive = badge.achieved;
            const progressPctRef = Math.min(100, Math.round(((stats.referrals || 0) / (badge.referrals || 1)) * 100));
            const progressPctVol = Math.min(100, Math.round(((stats.volume || 0) / (badge.volume || 1)) * 100));
            return (
              <motion.div key={badge.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: idx * 0.05 }}>
                <GradientGlowCard className={`${glowActive ? 'ring-2 ring-emerald-400/60' : ''} hover:ring-2 hover:ring-cyan-400/40`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-semibold">{badge.name}</p>
                      <p className="text-xs text-gray-300">Commission {badge.commissionRange}</p>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-lg bg-white/10 border border-white/10 ${statusColor}`}>{status}</span>
                  </div>

                  {/* Reward image */}
                  <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                    <img src={badge.rewardImage} alt={`${badge.reward} image`} className="w-full h-36 sm:h-44 object-cover" />
                  </div>

                  {/* Requirements – stacked on mobile */}
                  <div className="mt-4 space-y-3">
                    <div className="text-sm text-gray-200">Requirement</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <ProgressBar label={`Referrals (${Math.min(stats.referrals, badge.referrals)}/${badge.referrals})`} value={stats.referrals} target={badge.referrals} />
                      <ProgressBar label={`Volume (${formatCurrency(Math.min(stats.volume, badge.volume), 'USD')}/${formatCurrency(badge.volume, 'USD')})`} value={stats.volume} target={badge.volume} colorFrom="#a78bfa" colorTo="#22d3ee" />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-gray-300">Reward: <span className="font-medium text-white">{badge.reward}</span></div>
                    <button onClick={() => addNotification({ type: 'info', title: 'Details', message: `${badge.name} • ${badge.commissionRange}` })} className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs shadow-lg active:scale-[0.98]">Details</button>
                  </div>

                  {/* Soft glow animation on achieved */}
                  <AnimatePresence>
                    {badge.achieved && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.25 }} exit={{ opacity: 0 }} transition={{ duration: 1.2, repeat: Infinity, repeatType: 'mirror' }} className="absolute inset-0 rounded-2xl" style={{ background: 'radial-gradient(120px circle at 10% 10%, rgba(34,211,238,0.12), transparent 60%), radial-gradient(160px circle at 90% 80%, rgba(167,139,250,0.12), transparent 60%)' }} />
                    )}
                  </AnimatePresence>
                </GradientGlowCard>
              </motion.div>
            );
          })}
        </div>

        {/* Starter message */}
        {isStarterOnly && (
          <div className="mt-6 text-center text-sm text-gray-300">You are currently at the Starter rank. Begin referring and generating volume to unlock badges.</div>
        )}
      </div>

      {/* Confetti overlay when badge unlocks */}
      <ConfettiBurst show={confetti} />
    </DashboardLayout>
  );
}