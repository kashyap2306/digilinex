import React from 'react';
import { motion } from 'framer-motion';
import {
  WalletIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  BanknotesIcon,
  ClipboardDocumentIcon
} from '@heroicons/react/24/outline';

const WalletOverview = ({
  walletData,
  showBalances = true,
  onRefresh,
  onWithdrawClick,
  onBuyDLXClick,
  onStakeDLXClick,
  usdtDepositAddress
}) => {
  const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n || 0);
  const formatUSDT = (n) => `${(n || 0).toFixed(2)} USDT`;
  const formatDLX = (n) => `${(n || 0).toFixed(2)} DLX`;

  const totalAssetsUsd = (walletData?.usdtBalance || 0) + (walletData?.dlxBalance || 0) * (walletData?.dlxUsdPrice || 0);

  const copyAddress = async () => {
    if (!usdtDepositAddress) return;
    try {
      await navigator.clipboard.writeText(usdtDepositAddress);
    } catch {}
  };

  return (
    <div className="space-y-6">
      {/* Total Assets */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-[1px] bg-gradient-to-br from-cyan-500/40 via-blue-500/20 to-purple-600/40 shadow-[0_0_30px_rgba(88,111,255,0.18)]">
        <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 ring-2 ring-cyan-400/30 flex items-center justify-center text-white">
                <WalletIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-gray-400">Total Assets (USD)</div>
                <div className="text-3xl font-bold text-cyan-300">{showBalances ? totalAssetsUsd.toFixed(2) : '••••••'}</div>
              </div>
            </div>
            <button onClick={onRefresh} className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg hover:scale-[1.03] transition-transform">Refresh</button>
          </div>
          <div className="mt-3 text-xs text-gray-400">DLX valuation uses dynamic price when available.</div>
        </div>
      </motion.div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* USDT Wallet */}
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="rounded-2xl p-[1px] bg-gradient-to-br from-indigo-500/40 via-purple-500/30 to-pink-600/40 shadow-[0_10px_40px_rgba(124,77,255,0.2)]">
          <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 ring-2 ring-purple-400/30 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-xl blur-md bg-purple-400/30" />
                  <BanknotesIcon className="w-6 h-6 text-white relative" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-semibold">USDT Wallet</h4>
                  <p className="text-xs text-gray-400">Tether (USD)</p>
                </div>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-xs text-gray-400">Current Balance</div>
                <div className="text-3xl font-bold text-purple-300">{showBalances ? formatUSDT(walletData?.usdtBalance || 0) : '••••••'}</div>
              </div>
              {usdtDepositAddress && (
                <button onClick={copyAddress} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-200 hover:bg-white/10">
                  <ClipboardDocumentIcon className="w-4 h-4" />
                  <span className="text-xs">Copy deposit address</span>
                </button>
              )}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-lg hover:scale-[1.03] transition-transform">Deposit</button>
              <button onClick={onWithdrawClick} className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white font-medium shadow-lg hover:scale-[1.03] transition-transform">Withdraw</button>
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-slate-500 to-gray-700 text-white font-medium shadow-lg hover:scale-[1.03] transition-transform">Transfer</button>
            </div>
          </div>
        </motion.div>

        {/* DLX Token Wallet */}
        <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="rounded-2xl p-[1px] bg-gradient-to-br from-cyan-500/40 via-blue-500/30 to-teal-600/40 shadow-[0_10px_40px_rgba(88,111,255,0.2)]">
          <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 ring-2 ring-cyan-400/30 flex items-center justify-center">
                <div className="absolute inset-0 rounded-xl blur-md bg-cyan-400/30" />
                <span className="text-white font-bold">DLX</span>
              </div>
              <div>
                <h4 className="text-white text-lg font-semibold">DLX Token Wallet</h4>
                <p className="text-xs text-gray-400">Rewards & Staking</p>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-xs text-gray-400">Current Balance</div>
                <div className="text-3xl font-bold text-cyan-300">{showBalances ? formatDLX(walletData?.dlxBalance || 0) : '••••••'}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">USD Price</div>
                <div className="text-sm font-semibold text-gray-200">{walletData?.dlxUsdPrice ? `$${walletData.dlxUsdPrice.toFixed(4)}` : '—'}</div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button onClick={onBuyDLXClick} className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg hover:scale-[1.03] transition-transform">Buy DLX</button>
              <button onClick={onStakeDLXClick} className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-medium shadow-lg hover:scale-[1.03] transition-transform">Stake DLX</button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-white/5 border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center">
              <ArrowTrendingUpIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-gray-400">Earnings (INR)</div>
              <div className="text-white font-semibold">{showBalances ? formatINR(walletData?.totalEarnings?.inr || 0) : '••••••'}</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center">
              <ArrowTrendingDownIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-gray-400">Total Withdrawals (INR)</div>
              <div className="text-white font-semibold">{showBalances ? formatINR(walletData?.totalWithdrawals?.inr || 0) : '••••••'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletOverview;