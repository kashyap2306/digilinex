import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WithdrawModal = ({ open, onClose, onSubmit }) => {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [usdtAddress, setUsdtAddress] = useState('');
  const [bankOrUpi, setBankOrUpi] = useState('');

  useEffect(() => {
    if (!open) {
      setAmount('');
      setCurrency('INR');
      setUsdtAddress('');
      setBankOrUpi('');
    }
  }, [open]);

  const handleSubmit = () => {
    if (!amount || Number(amount) <= 0) return;
    const payload = {
      amount: Number(amount),
      currency,
      ...(currency === 'USDT' ? { usdtAddress } : { bankOrUpi })
    };
    onSubmit?.(payload);
    onClose?.();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70" onClick={onClose}></div>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-md crypto-card p-6 rounded-2xl"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Request Withdrawal</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Amount</label>
                <input
                  type="number"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                  placeholder="Enter amount"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                >
                  <option>INR</option>
                  <option>USDT</option>
                </select>
              </div>

              {currency === 'USDT' ? (
                <div>
                  <label className="block text-sm text-gray-300 mb-1">BEP-20 Address</label>
                  <input
                    type="text"
                    value={usdtAddress}
                    onChange={(e) => setUsdtAddress(e.target.value)}
                    className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                    placeholder="Enter your BEP-20 wallet address"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Bank / UPI ID</label>
                  <input
                    type="text"
                    value={bankOrUpi}
                    onChange={(e) => setBankOrUpi(e.target.value)}
                    className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                    placeholder="Enter bank account or UPI ID"
                  />
                </div>
              )}

              <div className="text-xs text-gray-400 space-y-1">
                <p>USDT withdrawals take 4–5 hours.</p>
                <p>INR withdrawals take up to 24 hours.</p>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button onClick={onClose} className="px-4 py-2 rounded-xl bg-gray-800 text-white">Cancel</button>
                <button onClick={handleSubmit} className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 text-white hover:scale-[1.02] transition-transform">Request Withdrawal</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WithdrawModal;