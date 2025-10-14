import React, { useState } from 'react';
import { motion } from 'framer-motion';

const INR_PER_USDT = 83.0;

function formatInr(n) {
  return `₹${Number(n || 0).toLocaleString('en-IN')}`;
}

export default function PurchaseModal({ product, onClose, onConfirm }) {
  const [method, setMethod] = useState('razorpay');
  const [processing, setProcessing] = useState(false);
  const priceInUsdt = (product?.priceInInr || 0) / INR_PER_USDT;

  const handleConfirm = async () => {
    if (processing) return;
    setProcessing(true);
    try {
      await onConfirm(method);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale: 0.95, y: 10, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 10, opacity: 0 }}
        className="w-full max-w-md mx-4 rounded-2xl bg-gradient-to-br from-[#0f1c2b] to-[#0b1320] border border-white/10 p-6 text-white shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold">Confirm Purchase</h3>
            <p className="text-sm text-gray-300 mt-1">Complete your order securely</p>
          </div>
          <button className="text-gray-400 hover:text-white" onClick={onClose}>✕</button>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Product</span>
            <span className="font-semibold">{product?.title}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Price</span>
            <span className="font-semibold">{formatInr(product?.priceInInr)} <span className="text-xs text-gray-400">/ {priceInUsdt.toFixed(2)} USDT</span></span>
          </div>
        </div>

        <div className="mt-6">
          <label className="text-sm text-gray-300">Payment Method</label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[
              { key: 'razorpay', label: 'Razorpay' },
              { key: 'wallet', label: 'Wallet' },
              { key: 'usdt', label: 'USDT' },
            ].map((m) => (
              <button
                key={m.key}
                onClick={() => setMethod(m.key)}
                className={`px-3 py-2 rounded-xl border text-sm ${method === m.key ? 'bg-blue-600 border-blue-500' : 'bg-white/5 border-white/10 hover:border-blue-400/40'}`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/20">Cancel</button>
          <button onClick={handleConfirm} disabled={processing} className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-50">
            {processing ? 'Processing…' : 'Confirm Purchase'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}