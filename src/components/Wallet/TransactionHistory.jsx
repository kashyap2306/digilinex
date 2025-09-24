import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CurrencyRupeeIcon,
  BanknotesIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  CalendarDaysIcon,
  UserIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/outline';

const TransactionHistory = ({ transactions: propTransactions }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  // Mock transaction data
  const mockTransactions = [
    {
      id: 'TXN001',
      type: 'commission',
      amount: 2500.00,
      currency: 'INR',
      status: 'completed',
      date: new Date('2024-01-15T10:30:00'),
      description: 'Commission from Web Development service',
      referralUserId: 'USER123',
      serviceName: 'Premium Web Development Package',
      commissionRate: 25
    },
    {
      id: 'TXN002',
      type: 'withdrawal',
      amount: 5000.00,
      currency: 'INR',
      status: 'pending',
      date: new Date('2024-01-14T15:45:00'),
      description: 'Withdrawal to bank account',
      bankDetails: {
        accountNumber: '****1234',
        bankName: 'HDFC Bank'
      }
    },
    {
      id: 'TXN003',
      type: 'commission',
      amount: 45.50,
      currency: 'USDT',
      status: 'completed',
      date: new Date('2024-01-13T09:15:00'),
      description: 'Commission from Digital Marketing service',
      referralUserId: 'USER456',
      serviceName: 'Social Media Marketing',
      commissionRate: 20
    },
    {
      id: 'TXN004',
      type: 'withdrawal',
      amount: 100.00,
      currency: 'USDT',
      status: 'approved',
      date: new Date('2024-01-12T14:20:00'),
      description: 'USDT withdrawal to wallet',
      usdtAddress: 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE'
    },
    {
      id: 'TXN005',
      type: 'commission',
      amount: 1800.00,
      currency: 'INR',
      status: 'completed',
      date: new Date('2024-01-11T11:30:00'),
      description: 'Commission from SEO Optimization service',
      referralUserId: 'USER789',
      serviceName: 'Advanced SEO Package',
      commissionRate: 30
    },
    {
      id: 'TXN006',
      type: 'withdrawal',
      amount: 3000.00,
      currency: 'INR',
      status: 'rejected',
      date: new Date('2024-01-10T16:45:00'),
      description: 'Withdrawal request rejected - Invalid bank details',
      rejectionReason: 'Invalid IFSC code provided'
    },
    {
      id: 'TXN007',
      type: 'commission',
      amount: 75.25,
      currency: 'USDT',
      status: 'completed',
      date: new Date('2024-01-09T13:10:00'),
      description: 'Commission from E-commerce Development',
      referralUserId: 'USER321',
      serviceName: 'E-commerce Store Setup',
      commissionRate: 22
    },
    {
      id: 'TXN008',
      type: 'manual_credit',
      amount: 500.00,
      currency: 'INR',
      status: 'completed',
      date: new Date('2024-01-08T10:00:00'),
      description: 'Manual credit - Bonus reward',
      adminNote: 'Performance bonus for Q4 2023'
    }
  ];

  const transactions = propTransactions || mockTransactions;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
      case 'pending':
        return <ClockIcon className="w-5 h-5 text-yellow-400" />;
      case 'rejected':
        return <XCircleIcon className="w-5 h-5 text-red-400" />;
      default:
        return <ClockIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return 'text-green-400 bg-green-400/10';
      case 'pending':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'rejected':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'commission':
        return <ArrowDownIcon className="w-5 h-5 text-green-400" />;
      case 'withdrawal':
        return <ArrowUpIcon className="w-5 h-5 text-red-400" />;
      case 'manual_credit':
        return <ArrowDownIcon className="w-5 h-5 text-blue-400" />;
      default:
        return <ArrowDownIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const getCurrencyIcon = (currency) => {
    return currency === 'INR' ? 
      <CurrencyRupeeIcon className="w-4 h-4" /> : 
      <BanknotesIcon className="w-4 h-4" />;
  };

  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    // Filter by type
    if (filter !== 'all') {
      filtered = filtered.filter(tx => tx.type === filter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(tx => 
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (tx.serviceName && tx.serviceName.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by date range
    if (dateRange !== 'all') {
      const now = new Date();
      const days = {
        '7d': 7,
        '30d': 30,
        '90d': 90
      };
      
      if (days[dateRange]) {
        const cutoffDate = new Date(now.getTime() - days[dateRange] * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(tx => tx.date >= cutoffDate);
      }
    }

    // Sort transactions
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'amount':
          aValue = a.amount;
          bValue = b.amount;
          break;
        case 'type':
          aValue = a.type;
          bValue = b.type;
          break;
        default:
          aValue = a.date;
          bValue = b.date;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [transactions, filter, searchTerm, dateRange, sortBy, sortOrder]);

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const formatAmount = (amount, currency) => {
    if (currency === 'INR') {
      return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    } else {
      return `${amount.toFixed(2)} USDT`;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <ClockIcon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Transaction History</h2>
          <p className="text-gray-400 text-sm">Track all your wallet activities</p>
        </div>
      </div>

      {/* Filters */}
      <div className="crypto-card p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Type Filter */}
          <div className="relative">
            <FunnelIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none"
            >
              <option value="all">All Types</option>
              <option value="commission">Commissions</option>
              <option value="withdrawal">Withdrawals</option>
              <option value="manual_credit">Manual Credits</option>
            </select>
          </div>

          {/* Date Range */}
          <div className="relative">
            <CalendarDaysIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none"
            >
              <option value="all">All Time</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>

          {/* Sort */}
          <div className="flex space-x-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none"
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="type">Type</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white hover:bg-gray-700 transition-colors"
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                className="crypto-card p-4 hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    {/* Type Icon */}
                    <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                      {getTypeIcon(transaction.type)}
                    </div>

                    {/* Transaction Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-white font-medium truncate">
                          {transaction.description}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                          {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center space-x-1">
                          <ClockIcon className="w-4 h-4" />
                          <span>{formatDate(transaction.date)}</span>
                        </span>
                        
                        {transaction.referralUserId && (
                          <span className="flex items-center space-x-1">
                            <UserIcon className="w-4 h-4" />
                            <span>User: {transaction.referralUserId}</span>
                          </span>
                        )}
                        
                        {transaction.serviceName && (
                          <span className="flex items-center space-x-1">
                            <ShoppingBagIcon className="w-4 h-4" />
                            <span className="truncate">{transaction.serviceName}</span>
                          </span>
                        )}
                        
                        {transaction.commissionRate && (
                          <span className="text-green-400">
                            {transaction.commissionRate}% commission
                          </span>
                        )}
                      </div>

                      {/* Additional Details */}
                      {transaction.rejectionReason && (
                        <p className="text-red-400 text-sm mt-1">
                          Reason: {transaction.rejectionReason}
                        </p>
                      )}
                      
                      {transaction.adminNote && (
                        <p className="text-blue-400 text-sm mt-1">
                          Note: {transaction.adminNote}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Amount and Status */}
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <div className={`flex items-center space-x-1 font-semibold ${
                        transaction.type === 'commission' || transaction.type === 'manual_credit' 
                          ? 'text-green-400' 
                          : 'text-red-400'
                      }`}>
                        {getCurrencyIcon(transaction.currency)}
                        <span>
                          {transaction.type === 'withdrawal' ? '-' : '+'}
                          {formatAmount(transaction.amount, transaction.currency)}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">ID: {transaction.id}</p>
                    </div>
                    {getStatusIcon(transaction.status)}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="crypto-card p-8 text-center"
            >
              <ClockIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No Transactions Found</h3>
              <p className="text-gray-500">
                {searchTerm || filter !== 'all' || dateRange !== 'all'
                  ? 'Try adjusting your filters to see more results.'
                  : 'Your transaction history will appear here once you start earning commissions or making withdrawals.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Summary Stats */}
      {filteredTransactions.length > 0 && (
        <div className="crypto-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-400">
                {filteredTransactions.filter(tx => tx.type === 'commission').length}
              </p>
              <p className="text-gray-400 text-sm">Commissions</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-400">
                {filteredTransactions.filter(tx => tx.type === 'withdrawal').length}
              </p>
              <p className="text-gray-400 text-sm">Withdrawals</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-400">
                {filteredTransactions.filter(tx => tx.status === 'pending').length}
              </p>
              <p className="text-gray-400 text-sm">Pending</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-400">
                ₹{filteredTransactions
                  .filter(tx => tx.type === 'commission' && tx.currency === 'INR')
                  .reduce((sum, tx) => sum + tx.amount, 0)
                  .toLocaleString('en-IN')}
              </p>
              <p className="text-gray-400 text-sm">Total Earned (INR)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;