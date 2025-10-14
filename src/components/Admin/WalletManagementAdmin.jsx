import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  WalletIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  MinusIcon,
  UserIcon,
  CurrencyRupeeIcon,
  BanknotesIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  PencilIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

const WalletManagementAdmin = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [adjustmentData, setAdjustmentData] = useState({
    type: 'credit', // credit or debit
    currency: 'INR',
    amount: '',
    reason: '',
    notes: ''
  });
  const [processing, setProcessing] = useState(false);

  // Mock admin user
  const adminUser = {
    id: 'admin123',
    name: 'Admin User',
    email: 'admin@digilinex.com'
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      // Mock user data with wallet information
      const mockUsers = [
        {
          id: 'user_123',
          name: 'Rahul Sharma',
          email: 'rahul@example.com',
          phone: '+91 9876543210',
          joinedAt: new Date('2024-01-10'),
          isActive: true,
          affiliateStatus: 'approved',
          wallet: {
            inr: {
              balance: 15750.50,
              totalEarned: 25000,
              totalWithdrawn: 9249.50,
              // pendingWithdrawals: 0
            },
            usdt: {
              balance: 245.75,
              totalEarned: 400,
              totalWithdrawn: 154.25,
              // pendingWithdrawals: 0
            }
          },
          recentTransactions: [
            { id: 'tx_001', type: 'commission', amount: 500, currency: 'INR', date: new Date('2024-01-20') },
            { id: 'tx_002', type: 'withdrawal', amount: -2000, currency: 'INR', date: new Date('2024-01-18') },
            { id: 'tx_003', type: 'commission', amount: 25.5, currency: 'USDT', date: new Date('2024-01-17') }
          ]
        },
        {
          id: 'user_456',
          name: 'Priya Patel',
          email: 'priya@example.com',
          phone: '+91 9876543211',
          joinedAt: new Date('2024-01-12'),
          isActive: true,
          affiliateStatus: 'pending',
          wallet: {
            inr: {
              balance: 8250.00,
              totalEarned: 12000,
              totalWithdrawn: 3750,
              // pendingWithdrawals: 1500
            },
            usdt: {
              balance: 125.30,
              totalEarned: 200,
              totalWithdrawn: 74.70,
              // pendingWithdrawals: 50
            }
          },
          recentTransactions: [
            { id: 'tx_004', type: 'commission', amount: 750, currency: 'INR', date: new Date('2024-01-19') },
            { id: 'tx_005', type: 'withdrawal_request', amount: -1500, currency: 'INR', date: new Date('2024-01-19') },
            { id: 'tx_006', type: 'commission', amount: 15.8, currency: 'USDT', date: new Date('2024-01-16') }
          ]
        },
        {
          id: 'user_789',
          name: 'Amit Kumar',
          email: 'amit@example.com',
          phone: '+91 9876543212',
          joinedAt: new Date('2024-01-08'),
          isActive: true,
          affiliateStatus: 'approved',
          wallet: {
            inr: {
              balance: 22100.75,
              totalEarned: 35000,
              totalWithdrawn: 12899.25,
              // pendingWithdrawals: 0
            },
            usdt: {
              balance: 380.90,
              totalEarned: 500,
              totalWithdrawn: 119.10,
              pendingWithdrawals: 0
            }
          },
          recentTransactions: [
            { id: 'tx_007', type: 'commission', amount: 1200, currency: 'INR', date: new Date('2024-01-21') },
            { id: 'tx_008', type: 'commission', amount: 45.2, currency: 'USDT', date: new Date('2024-01-20') },
            { id: 'tx_009', type: 'withdrawal', amount: -5000, currency: 'INR', date: new Date('2024-01-15') }
          ]
        },
        {
          id: 'user_101',
          name: 'Sneha Singh',
          email: 'sneha@example.com',
          phone: '+91 9876543213',
          joinedAt: new Date('2024-01-15'),
          isActive: false,
          affiliateStatus: 'rejected',
          wallet: {
            inr: {
              balance: 0,
              totalEarned: 0,
              totalWithdrawn: 0,
              pendingWithdrawals: 0
            },
            usdt: {
              balance: 0,
              totalEarned: 0,
              totalWithdrawn: 0,
              pendingWithdrawals: 0
            }
          },
          recentTransactions: []
        }
      ];

      setUsers(mockUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = users;
    
    if (searchTerm) {
      filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone.includes(searchTerm)
      );
    }
    
    setFilteredUsers(filtered);
  };

  const handleWalletAdjustment = async () => {
    if (!selectedUser || !adjustmentData.amount || !adjustmentData.reason) {
      alert('Please fill in all required fields');
      return;
    }

    setProcessing(true);
    
    try {
      const amount = parseFloat(adjustmentData.amount);
      const adjustmentAmount = adjustmentData.type === 'credit' ? amount : -amount;

      // Update user's wallet balance
      const updatedUsers = users.map(user => {
        if (user.id === selectedUser.id) {
          const updatedWallet = { ...user.wallet };
          
          if (adjustmentData.currency === 'INR') {
            updatedWallet.inr.balance += adjustmentAmount;
            if (adjustmentData.type === 'credit') {
              updatedWallet.inr.totalEarned += amount;
            }
          } else {
            updatedWallet.usdt.balance += adjustmentAmount;
            if (adjustmentData.type === 'credit') {
              updatedWallet.usdt.totalEarned += amount;
            }
          }

          // Add transaction record
          const newTransaction = {
            id: `tx_${Date.now()}`,
            type: `admin_${adjustmentData.type}`,
            amount: adjustmentAmount,
            currency: adjustmentData.currency,
            date: new Date(),
            reason: adjustmentData.reason,
            notes: adjustmentData.notes,
            processedBy: adminUser.id
          };

          return {
            ...user,
            wallet: updatedWallet,
            recentTransactions: [newTransaction, ...user.recentTransactions.slice(0, 9)]
          };
        }
        return user;
      });

      setUsers(updatedUsers);
      
      // Reset form and close modal
      setAdjustmentData({
        type: 'credit',
        currency: 'INR',
        amount: '',
        reason: '',
        notes: ''
      });
      setShowAdjustmentModal(false);
      
      alert(`Wallet ${adjustmentData.type} of ${formatCurrency(amount, adjustmentData.currency)} processed successfully!`);
      
    } catch (error) {
      console.error('Error processing wallet adjustment:', error);
      alert('An error occurred while processing the adjustment.');
    } finally {
      setProcessing(false);
    }
  };

  const formatCurrency = (amount, currency) => {
    if (currency === 'INR') {
      return `₹${amount.toLocaleString('en-IN')}`;
    } else {
      return `${amount.toFixed(4)} USDT`;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircleIcon className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <ClockIcon className="w-4 h-4 text-yellow-500" />;
      case 'rejected':
        return <ExclamationTriangleIcon className="w-4 h-4 text-red-500" />;
      default:
        return <ClockIcon className="w-4 h-4 text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white mb-2">Loading User Wallets</h2>
          <p className="text-gray-400">Fetching wallet data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                <WalletIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Wallet Management</h1>
                <p className="text-gray-400">Manage user wallets and process manual adjustments</p>
              </div>
            </div>

            <button
              onClick={fetchUsers}
              disabled={loading}
              className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowPathIcon className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {/* Search */}
          <div className="crypto-card p-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                placeholder="Search users by name, email, or phone..."
              />
            </div>
          </div>
        </div>

        {/* Users List */}
        <div className="crypto-card">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-12">
              <UserIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Users Found</h3>
              <p className="text-gray-400">
                {searchTerm ? 'No users match your search criteria.' : 'No users found in the system.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">User</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">INR Balance</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">USDT Balance</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Status</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Total Earned</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                            <UserIcon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-white font-medium">{user.name}</p>
                            <p className="text-gray-400 text-sm">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <CurrencyRupeeIcon className="w-5 h-5 text-green-400" />
                          <div>
                            <p className="text-white font-semibold">
                              {formatCurrency(user.wallet.inr.balance, 'INR')}
                            </p>
                            {/* {user.wallet.inr.pendingWithdrawals > 0 && (
                              <p className="text-yellow-400 text-sm">
                                Pending: {formatCurrency(user.wallet.inr.pendingWithdrawals, 'INR')}
                              </p>
                            )} */}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <BanknotesIcon className="w-5 h-5 text-yellow-400" />
                          <div>
                            <p className="text-white font-semibold">
                              {formatCurrency(user.wallet.usdt.balance, 'USDT')}
                            </p>
                            {/* {user.wallet.usdt.pendingWithdrawals > 0 && (
                              <p className="text-yellow-400 text-sm">
                                Pending: {formatCurrency(user.wallet.usdt.pendingWithdrawals, 'USDT')}
                              </p>
                            )} */}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(user.affiliateStatus)}
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(user.affiliateStatus)}`}>
                            {user.affiliateStatus.charAt(0).toUpperCase() + user.affiliateStatus.slice(1)}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="text-white font-medium">
                            {formatCurrency(user.wallet.inr.totalEarned, 'INR')}
                          </p>
                          <p className="text-gray-400 text-sm">
                            {formatCurrency(user.wallet.usdt.totalEarned, 'USDT')}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowUserModal(true);
                            }}
                            className="flex items-center space-x-1 bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded-lg transition-colors"
                          >
                            <EyeIcon className="w-4 h-4" />
                            <span className="hidden md:inline">View</span>
                          </button>
                          
                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowAdjustmentModal(true);
                            }}
                            className="flex items-center space-x-1 bg-purple-600 hover:bg-purple-500 text-white px-3 py-2 rounded-lg transition-colors"
                          >
                            <PencilIcon className="w-4 h-4" />
                            <span className="hidden md:inline">Adjust</span>
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* User Details Modal */}
        <AnimatePresence>
          {showUserModal && selectedUser && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setShowUserModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-gray-800 rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">User Wallet Details</h2>
                  <button
                    onClick={() => setShowUserModal(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <ExclamationTriangleIcon className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* User Info */}
                  <div className="crypto-card p-4">
                    <h3 className="text-lg font-semibold text-white mb-4">User Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-gray-400 text-sm">Name</p>
                        <p className="text-white font-medium">{selectedUser.name}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Email</p>
                        <p className="text-white font-medium">{selectedUser.email}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Phone</p>
                        <p className="text-white font-medium">{selectedUser.phone}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Joined</p>
                        <p className="text-white font-medium">
                          {selectedUser.joinedAt.toLocaleDateString('en-IN')}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Status</p>
                        <div className="flex items-center space-x-2 mt-1">
                          {getStatusIcon(selectedUser.affiliateStatus)}
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(selectedUser.affiliateStatus)}`}>
                            {selectedUser.affiliateStatus.charAt(0).toUpperCase() + selectedUser.affiliateStatus.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Wallet Summary */}
                  <div className="crypto-card p-4">
                    <h3 className="text-lg font-semibold text-white mb-4">Wallet Summary</h3>
                    <div className="space-y-4">
                      {/* INR Wallet */}
                      <div className="bg-gray-700 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <CurrencyRupeeIcon className="w-5 h-5 text-green-400" />
                          <h4 className="text-white font-medium">INR Wallet</h4>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-gray-400">Balance</p>
                            <p className="text-white font-semibold">
                              {formatCurrency(selectedUser.wallet.inr.balance, 'INR')}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400">Total Earned</p>
                            <p className="text-green-400 font-semibold">
                              {formatCurrency(selectedUser.wallet.inr.totalEarned, 'INR')}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400">Total Withdrawn</p>
                            <p className="text-red-400 font-semibold">
                              {formatCurrency(selectedUser.wallet.inr.totalWithdrawn, 'INR')}
                            </p>
                          </div>
                          <div>
                            {/* <p className="text-gray-400">Pending</p> */}
                            <p className="text-yellow-400 font-semibold">
                              {formatCurrency(selectedUser.wallet.inr.pendingWithdrawals, 'INR')}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* USDT Wallet */}
                      <div className="bg-gray-700 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <BanknotesIcon className="w-5 h-5 text-yellow-400" />
                          <h4 className="text-white font-medium">USDT Wallet</h4>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-gray-400">Balance</p>
                            <p className="text-white font-semibold">
                              {formatCurrency(selectedUser.wallet.usdt.balance, 'USDT')}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400">Total Earned</p>
                            <p className="text-green-400 font-semibold">
                              {formatCurrency(selectedUser.wallet.usdt.totalEarned, 'USDT')}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400">Total Withdrawn</p>
                            <p className="text-red-400 font-semibold">
                              {formatCurrency(selectedUser.wallet.usdt.totalWithdrawn, 'USDT')}
                            </p>
                          </div>
                          <div>
                            {/* <p className="text-gray-400">Pending</p> */}
                            <p className="text-yellow-400 font-semibold">
                              {formatCurrency(selectedUser.wallet.usdt.pendingWithdrawals, 'USDT')}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Transactions */}
                <div className="crypto-card p-4 mt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Recent Transactions</h3>
                  {selectedUser.recentTransactions.length === 0 ? (
                    <p className="text-gray-400 text-center py-4">No recent transactions</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedUser.recentTransactions.slice(0, 5).map((transaction) => (
                        <div key={transaction.id} className="flex items-center justify-between bg-gray-700 rounded-lg p-3">
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              transaction.amount > 0 ? 'bg-green-500' : 'bg-red-500'
                            }`}>
                              {transaction.amount > 0 ? (
                                <PlusIcon className="w-4 h-4 text-white" />
                              ) : (
                                <MinusIcon className="w-4 h-4 text-white" />
                              )}
                            </div>
                            <div>
                              <p className="text-white font-medium capitalize">
                                {transaction.type.replace('_', ' ')}
                              </p>
                              <p className="text-gray-400 text-sm">
                                {transaction.date.toLocaleDateString('en-IN')}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`font-semibold ${
                              transaction.amount > 0 ? 'text-green-400' : 'text-red-400'
                            }`}>
                              {transaction.amount > 0 ? '+' : ''}
                              {formatCurrency(Math.abs(transaction.amount), transaction.currency)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wallet Adjustment Modal */}
        <AnimatePresence>
          {showAdjustmentModal && selectedUser && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setShowAdjustmentModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-gray-800 rounded-xl p-6 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">Wallet Adjustment</h2>
                  <button
                    onClick={() => setShowAdjustmentModal(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <ExclamationTriangleIcon className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">User</p>
                    <p className="text-white font-medium">{selectedUser.name}</p>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Adjustment Type</label>
                    <select
                      value={adjustmentData.type}
                      onChange={(e) => setAdjustmentData(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="credit">Credit (Add Money)</option>
                      <option value="debit">Debit (Deduct Money)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Currency</label>
                    <select
                      value={adjustmentData.currency}
                      onChange={(e) => setAdjustmentData(prev => ({ ...prev, currency: e.target.value }))}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USDT">USDT</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Amount *</label>
                    <input
                      type="number"
                      value={adjustmentData.amount}
                      onChange={(e) => setAdjustmentData(prev => ({ ...prev, amount: e.target.value }))}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                      placeholder="Enter amount"
                      min="0"
                      step={adjustmentData.currency === 'USDT' ? '0.0001' : '1'}
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Reason *</label>
                    <select
                      value={adjustmentData.reason}
                      onChange={(e) => setAdjustmentData(prev => ({ ...prev, reason: e.target.value }))}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="">Select reason</option>
                      <option value="manual_correction">Manual Correction</option>
                      <option value="bonus_credit">Bonus Credit</option>
                      <option value="refund">Refund</option>
                      <option value="penalty">Penalty</option>
                      <option value="system_error">System Error Correction</option>
                      <option value="promotional">Promotional Credit</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Notes (Optional)</label>
                    <textarea
                      value={adjustmentData.notes}
                      onChange={(e) => setAdjustmentData(prev => ({ ...prev, notes: e.target.value }))}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                      rows="3"
                      placeholder="Additional notes..."
                    />
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      onClick={() => setShowAdjustmentModal(false)}
                      className="flex-1 bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleWalletAdjustment}
                      disabled={processing || !adjustmentData.amount || !adjustmentData.reason}
                      className="flex-1 bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      {processing ? 'Processing...' : `${adjustmentData.type === 'credit' ? 'Credit' : 'Debit'} Wallet`}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WalletManagementAdmin;