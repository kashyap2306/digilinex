import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DepositModal = ({ open, onClose, onProceed }) => {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USDT');
  const [method, setMethod] = useState('Crypto');
  const [txHash, setTxHash] = useState('');
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    if (!open) {
      setAmount('');
      setCurrency('USDT');
      setMethod('Crypto');
      setTxHash('');
      setReferenceId('');
    }
  }, [open]);

  const handleProceed = async () => {
    if (!amount || Number(amount) <= 0) return;
    if (currency === 'USDT' && method === 'Crypto' && !txHash.trim()) return;
    if (currency === 'INR' && method === 'Razorpay' && !referenceId.trim()) return;
    if (onProceed) {
      onProceed({ amount, method, currency, txHash, referenceId });
    } else {
      try {
        const { serverTimestamp } = await import('firebase/firestore');
        const { addDoc, collection } = await import('firebase/firestore');
        const { db } = await import('../../lib/firebase');
        await addDoc(collection(db, 'transactions'), {
          amount: Number(amount),
          currency,
          method,
          txHash: txHash || null,
          referenceId: referenceId || null,
          status: 'pending',
          createdAt: serverTimestamp(),
        });
      } catch (e) {
        console.error('Failed to record transaction', e);
      }
    }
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
            <h3 className="text-xl font-semibold text-white mb-4">Deposit Funds</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                >
                  <option value="USDT">USDT</option>
                  <option value="INR">INR</option>
                </select>
              </div>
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
                <label className="block text-sm text-gray-300 mb-1">Payment Method</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                >
                  {currency === 'USDT' && <option value="Crypto">Crypto</option>}
                  {currency === 'INR' && <option value="Razorpay">Razorpay</option>}
                </select>
              </div>
              {currency === 'USDT' && method === 'Crypto' && (
                <div className="space-y-2">
                  <p className="text-xs text-gray-400">Send USDT (TRC20) to this address:</p>
                  <div className="flex items-center justify-between bg-gray-800 rounded-xl px-3 py-2">
                    <code className="text-gray-300 text-xs break-all">TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE</code>
                    <button
                      onClick={() => navigator.clipboard.writeText('TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE')}
                      className="text-xs text-cyan-400 hover:text-cyan-300"
                    >Copy</button>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">Transaction Hash</label>
                    <input
                      type="text"
                      value={txHash}
                      onChange={(e) => setTxHash(e.target.value)}
                      className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                      placeholder="Paste TX hash after sending"
                    />
                  </div>
                </div>
              )}
              {currency === 'INR' && method === 'Razorpay' && (
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Razorpay Payment ID</label>
                  <input
                    type="text"
                    value={referenceId}
                    onChange={(e) => setReferenceId(e.target.value)}
                    className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                    placeholder="Enter Razorpay payment ID"
                  />
                </div>
              )}
              <div className="flex items-center justify-end space-x-3 pt-2">
                <button onClick={onClose} className="px-4 py-2 rounded-xl bg-gray-800 text-white">Cancel</button>
                <button onClick={handleProceed} className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] transition-transform">Proceed to Payment</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DepositModal;