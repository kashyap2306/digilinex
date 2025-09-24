import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BanknotesIcon,
  CurrencyRupeeIcon,
  ArrowRightIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

const WithdrawForm = ({ walletData, onWithdrawRequest }) => {
  const [withdrawalType, setWithdrawalType] = useState('INR');
  const [amount, setAmount] = useState('');
  const [bankDetails, setBankDetails] = useState({
    accountNumber: '',
    ifscCode: '',
    accountHolderName: '',
    bankName: ''
  });
  const [usdtAddress, setUsdtAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock wallet data
  const wallet = walletData || {
    inrBalance: 15420.50,
    usdtBalance: 185.75,
    minWithdrawal: { INR: 500, USDT: 10 },
    maxWithdrawal: { INR: 50000, USDT: 1000 }
  };

  const validateForm = () => {
    const newErrors = {};
    const withdrawAmount = parseFloat(amount);
    const availableBalance = withdrawalType === 'INR' ? wallet.inrBalance : wallet.usdtBalance;
    const minAmount = wallet.minWithdrawal[withdrawalType];
    const maxAmount = wallet.maxWithdrawal[withdrawalType];

    // Amount validation
    if (!amount || isNaN(withdrawAmount) || withdrawAmount <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    } else if (withdrawAmount < minAmount) {
      newErrors.amount = `Minimum withdrawal amount is ${minAmount} ${withdrawalType}`;
    } else if (withdrawAmount > maxAmount) {
      newErrors.amount = `Maximum withdrawal amount is ${maxAmount} ${withdrawalType}`;
    } else if (withdrawAmount > availableBalance) {
      newErrors.amount = 'Insufficient balance';
    }

    // Bank details validation for INR
    if (withdrawalType === 'INR') {
      if (!bankDetails.accountNumber) {
        newErrors.accountNumber = 'Account number is required';
      } else if (!/^\d{9,18}$/.test(bankDetails.accountNumber)) {
        newErrors.accountNumber = 'Invalid account number format';
      }

      if (!bankDetails.ifscCode) {
        newErrors.ifscCode = 'IFSC code is required';
      } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(bankDetails.ifscCode.toUpperCase())) {
        newErrors.ifscCode = 'Invalid IFSC code format';
      }

      if (!bankDetails.accountHolderName) {
        newErrors.accountHolderName = 'Account holder name is required';
      }

      if (!bankDetails.bankName) {
        newErrors.bankName = 'Bank name is required';
      }
    }

    // USDT address validation
    if (withdrawalType === 'USDT') {
      if (!usdtAddress) {
        newErrors.usdtAddress = 'USDT wallet address is required';
      } else if (!/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$|^0x[a-fA-F0-9]{40}$|^T[A-Za-z1-9]{33}$/.test(usdtAddress)) {
        newErrors.usdtAddress = 'Invalid USDT wallet address format';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const withdrawalData = {
        type: withdrawalType,
        amount: parseFloat(amount),
        ...(withdrawalType === 'INR' ? { bankDetails } : { usdtAddress }),
        timestamp: new Date(),
        status: 'pending'
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (onWithdrawRequest) {
        onWithdrawRequest(withdrawalData);
      }

      // Reset form and show success
      setAmount('');
      setBankDetails({
        accountNumber: '',
        ifscCode: '',
        accountHolderName: '',
        bankName: ''
      });
      setUsdtAddress('');
      setShowSuccess(true);
      
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error('Withdrawal request failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableBalance = withdrawalType === 'INR' ? wallet.inrBalance : wallet.usdtBalance;
  const minAmount = wallet.minWithdrawal[withdrawalType];
  const maxAmount = wallet.maxWithdrawal[withdrawalType];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
          <BanknotesIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Withdraw Funds</h2>
          <p className="text-gray-400 text-sm">Request withdrawal from your wallet</p>
        </div>
      </div>

      {/* Success Message */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="crypto-card p-4 bg-green-900/20 border-green-500/30"
          >
            <div className="flex items-center space-x-3">
              <CheckCircleIcon className="w-6 h-6 text-green-400" />
              <div>
                <h4 className="text-green-400 font-medium">Withdrawal Request Submitted</h4>
                <p className="text-gray-300 text-sm">Your request is being processed and will be reviewed by our team.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Currency Selection */}
        <div className="crypto-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Select Currency</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setWithdrawalType('INR')}
              className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                withdrawalType === 'INR'
                  ? 'border-cyan-500 bg-cyan-500/10'
                  : 'border-gray-600 bg-gray-800/50 hover:border-gray-500'
              }`}
            >
              <div className="flex items-center space-x-3">
                <CurrencyRupeeIcon className="w-8 h-8 text-green-400" />
                <div className="text-left">
                  <h4 className="text-white font-medium">Indian Rupees</h4>
                  <p className="text-gray-400 text-sm">Available: ₹{availableBalance.toFixed(2)}</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setWithdrawalType('USDT')}
              className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                withdrawalType === 'USDT'
                  ? 'border-cyan-500 bg-cyan-500/10'
                  : 'border-gray-600 bg-gray-800/50 hover:border-gray-500'
              }`}
            >
              <div className="flex items-center space-x-3">
                <BanknotesIcon className="w-8 h-8 text-yellow-400" />
                <div className="text-left">
                  <h4 className="text-white font-medium">USDT</h4>
                  <p className="text-gray-400 text-sm">Available: {wallet.usdtBalance.toFixed(2)} USDT</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Amount Input */}
        <div className="crypto-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Withdrawal Amount</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">
                Amount ({withdrawalType})
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder={`Enter amount (Min: ${minAmount} ${withdrawalType})`}
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    errors.amount ? 'border-red-500' : 'border-gray-600'
                  }`}
                  step="0.01"
                  min={minAmount}
                  max={Math.min(maxAmount, availableBalance)}
                />
                <button
                  type="button"
                  onClick={() => setAmount(availableBalance.toString())}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-400 text-sm hover:text-cyan-300"
                >
                  Max
                </button>
              </div>
              {errors.amount && (
                <p className="text-red-400 text-sm mt-1 flex items-center">
                  <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                  {errors.amount}
                </p>
              )}
            </div>

            <div className="bg-gray-800/50 p-3 rounded-lg">
              <div className="flex items-center space-x-2 text-sm">
                <InformationCircleIcon className="w-4 h-4 text-cyan-400" />
                <span className="text-gray-400">
                  Withdrawal limits: {minAmount} - {maxAmount} {withdrawalType}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bank Details for INR */}
        {withdrawalType === 'INR' && (
          <div className="crypto-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Bank Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Account Number</label>
                <input
                  type="text"
                  value={bankDetails.accountNumber}
                  onChange={(e) => setBankDetails({...bankDetails, accountNumber: e.target.value})}
                  placeholder="Enter account number"
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    errors.accountNumber ? 'border-red-500' : 'border-gray-600'
                  }`}
                />
                {errors.accountNumber && (
                  <p className="text-red-400 text-sm mt-1">{errors.accountNumber}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">IFSC Code</label>
                <input
                  type="text"
                  value={bankDetails.ifscCode}
                  onChange={(e) => setBankDetails({...bankDetails, ifscCode: e.target.value.toUpperCase()})}
                  placeholder="Enter IFSC code"
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    errors.ifscCode ? 'border-red-500' : 'border-gray-600'
                  }`}
                />
                {errors.ifscCode && (
                  <p className="text-red-400 text-sm mt-1">{errors.ifscCode}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Account Holder Name</label>
                <input
                  type="text"
                  value={bankDetails.accountHolderName}
                  onChange={(e) => setBankDetails({...bankDetails, accountHolderName: e.target.value})}
                  placeholder="Enter account holder name"
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    errors.accountHolderName ? 'border-red-500' : 'border-gray-600'
                  }`}
                />
                {errors.accountHolderName && (
                  <p className="text-red-400 text-sm mt-1">{errors.accountHolderName}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Bank Name</label>
                <input
                  type="text"
                  value={bankDetails.bankName}
                  onChange={(e) => setBankDetails({...bankDetails, bankName: e.target.value})}
                  placeholder="Enter bank name"
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    errors.bankName ? 'border-red-500' : 'border-gray-600'
                  }`}
                />
                {errors.bankName && (
                  <p className="text-red-400 text-sm mt-1">{errors.bankName}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* USDT Address for USDT */}
        {withdrawalType === 'USDT' && (
          <div className="crypto-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">USDT Wallet Address</h3>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Wallet Address</label>
              <input
                type="text"
                value={usdtAddress}
                onChange={(e) => setUsdtAddress(e.target.value)}
                placeholder="Enter your USDT wallet address"
                className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  errors.usdtAddress ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.usdtAddress && (
                <p className="text-red-400 text-sm mt-1">{errors.usdtAddress}</p>
              )}
              <p className="text-gray-400 text-xs mt-2">
                Supported networks: Bitcoin, Ethereum (ERC-20), Tron (TRC-20)
              </p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || !amount}
            className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:from-gray-600 disabled:to-gray-600 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>Submit Withdrawal Request</span>
                <ArrowRightIcon className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default WithdrawForm;