import React, { useMemo, useState } from 'react';
import { addDoc, collection, doc, serverTimestamp, updateDoc, increment } from 'firebase/firestore';
import { db } from '../../firebase/config';

const DLXWallet = ({ userId, availableDLX = 0, purchaseBalance = 0, rate = 0.1, onSwapped }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const parsed = useMemo(() => Math.max(0, Number(amount || 0)), [amount]);
  const usdt = useMemo(() => parsed * rate, [parsed, rate]);

  const handleMax = () => setAmount(String(Number(availableDLX.toFixed(2))));

  const handleSwap = async () => {
    if (!userId) return;
    const dlxAmount = parsed;
    if (!dlxAmount || dlxAmount <= 0) return;
    if (dlxAmount > availableDLX + 1e-8) return; // basic guard
    try {
      setLoading(true);
      const usdtAmount = Number(usdt.toFixed(2));
      // Record swap
      await addDoc(collection(db, 'swaps'), {
        userId,
        dlxAmount,
        usdtAmount,
        rate,
        createdAt: serverTimestamp(),
      });
      // Deduct DLX via withdrawals entry
      await addDoc(collection(db, 'withdrawals'), {
        userId,
        amount: dlxAmount,
        currency: 'DLX',
        method: 'swap',
        status: 'completed',
        createdAt: serverTimestamp(),
      });
      // Credit purchase wallet and transaction record
      await addDoc(collection(db, 'transactions'), {
        userId,
        type: 'purchase_wallet_credit',
        category: 'wallet',
        amount: usdtAmount,
        currency: 'USDT',
        status: 'completed',
        description: 'DLX→USDT swap credit to Purchase Wallet',
        createdAt: serverTimestamp(),
      });
      // Update user's purchase balance atomically
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        'wallet.purchaseBalance': increment(usdtAmount),
      });
      setAmount('');
      onSwapped && onSwapped();
    } catch (e) {
      console.error('Swap failed', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-4 md:p-6 mt-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white text-lg font-semibold">DLX Wallet</h3>
        <div className="text-xs text-gray-400">1 DLX = {rate} USDT</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <div className="p-3 rounded-lg bg-white/5 border border-gray-700">
          <p className="text-xs text-gray-400">Available DLX</p>
          <p className="text-white text-sm font-semibold">{Number(availableDLX).toFixed(2)} DLX</p>
        </div>
        <div className="p-3 rounded-lg bg-white/5 border border-gray-700">
          <p className="text-xs text-gray-400">Purchase Wallet</p>
          <p className="text-white text-sm font-semibold">{Number(purchaseBalance).toFixed(2)} USDT</p>
        </div>
        <div className="p-3 rounded-lg bg-white/5 border border-gray-700">
          <p className="text-xs text-gray-400">Rate</p>
          <p className="text-white text-sm font-semibold">Fixed</p>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-3 items-center">
        <div className="flex-1">
          <label className="text-xs text-gray-400">DLX Amount</label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Enter DLX to swap"
            min={0}
            className="w-full mt-1 px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm"
          />
        </div>
        <button onClick={handleMax} className="px-3 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white text-sm">Max</button>
        <div className="text-sm text-gray-300">≈ {usdt.toFixed(2)} USDT</div>
        <button
          onClick={handleSwap}
          disabled={loading || parsed <= 0 || parsed > availableDLX}
          className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:bg-gray-700 text-white text-sm"
        >
          {loading ? 'Swapping...' : 'Swap' }
        </button>
      </div>
      <p className="mt-3 text-gray-400 text-xs">After swap, USDT is credited to your Purchase Wallet.</p>
    </div>
  );
};

export default DLXWallet;