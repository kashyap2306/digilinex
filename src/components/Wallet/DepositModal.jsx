import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DepositModal = ({ open, onClose, onProceed }) => {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USDT');
  const [blockchain, setBlockchain] = useState('BEP20');
  const [txHash, setTxHash] = useState('');
  const [utr, setUtr] = useState('');

  useEffect(() => {
    if (!open) {
      setAmount('');
      setCurrency('USDT');
      setBlockchain('BEP20');
      setTxHash('');
      setUtr('');
    }
  }, [open]);

  const handleProceed = async () => {
    if (!amount || Number(amount) <= 0) return;
    if (currency === 'USDT' && !txHash.trim()) return;
    if (currency === 'INR' && !utr.trim()) return;
    if (onProceed) {
      onProceed({ amount, currency, blockchain, txHash, utr });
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
            <h3 className="text-xl font-semibold text-white mb-4">Add Funds</h3>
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
              {currency === 'USDT' && (
                <div className="space-y-2">
                  <label className="block text-sm text-gray-300 mb-1">Choose Blockchain</label>
                  <select
                    value={blockchain}
                    onChange={(e) => setBlockchain(e.target.value)}
                    className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                  >
                    <option value="BEP20">Binance Smart Chain (BEP20)</option>
                    <option value="TRC20">Tron Network (TRC20)</option>
                  </select>
                  <div className="space-y-2 mt-2">
                    <p className="text-xs text-gray-400">Deposit Addresses</p>
                    <div className="flex items-center justify-between bg-gray-800 rounded-xl px-3 py-2">
                      <code className="text-gray-300 text-xs break-all">BSC: 0x85fdfd1a83c4bc9a8c11f3b1308ead5d397d41d3</code>
                      <button
                        onClick={() => navigator.clipboard.writeText('0x85fdfd1a83c4bc9a8c11f3b1308ead5d397d41d3')}
                        className="text-xs text-cyan-400 hover:text-cyan-300"
                      >Copy</button>
                    </div>
                    <div className="flex items-center justify-between bg-gray-800 rounded-xl px-3 py-2">
                      <code className="text-gray-300 text-xs break-all">TRC20: TH1s69X1MqxJJme6BVPU3XFXhk8QwSXa7M</code>
                      <button
                        onClick={() => navigator.clipboard.writeText('TH1s69X1MqxJJme6BVPU3XFXhk8QwSXa7M')}
                        className="text-xs text-cyan-400 hover:text-cyan-300"
                      >Copy</button>
                    </div>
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
              {currency === 'INR' && (
                <div>
                  <p className="text-xs text-gray-400 mb-2">UPI ID: <span className="text-white">digilinex@axl</span></p>
                  <label className="block text-sm text-gray-300 mb-1">Transaction ID / UTR Number</label>
                  <input
                    type="text"
                    value={utr}
                    onChange={(e) => setUtr(e.target.value)}
                    className="w-full bg-gray-800 text-white rounded-xl px-3 py-2 outline-none"
                    placeholder="Enter transaction ID or UTR"
                  />
                </div>
              )}
              <div className="flex items-center justify-end space-x-3 pt-2">
                <button onClick={onClose} className="px-4 py-2 rounded-xl bg-gray-800 text-white">Cancel</button>
                <button onClick={handleProceed} className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:scale-[1.02] transition-transform">Submit</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DepositModal;