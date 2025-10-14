import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import Button from '../components/Common/Button';
import Card from '../components/Common/Card';

const UserProfile = () => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({});
  const [walletData, setWalletData] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [addFundsAmount, setAddFundsAmount] = useState('');

  // Mock data - Replace with Firebase data
  useEffect(() => {
    const loadUserData = async () => {
      setLoading(true);
      
      // Simulate API call to Firebase
      setTimeout(() => {
        const mockProfileData = {
          id: 'user123',
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1 (555) 123-4567',
          avatar: '👤',
          bio: 'Digital entrepreneur and tech enthusiast. Passionate about creating innovative solutions.',
          location: 'San Francisco, CA',
          website: 'https://johndoe.com',
          joinDate: '2023-06-15',
          lastLogin: '2024-01-20T10:30:00Z',
          emailVerified: true,
          phoneVerified: true,
          twoFactorEnabled: false,
          preferences: {
            notifications: {
              email: true,
              sms: false,
              push: true
            },
            privacy: {
              profileVisible: true,
              showEmail: false,
              showPhone: false
            }
          }
        };

        const mockWalletData = {
          balance: 1247.85,
          currency: 'USD',
          totalEarnings: 5420.30,
          totalSpent: 4172.45,
          pendingBalance: 125.50,
          lastTransaction: '2024-01-20T09:15:00Z',
          paymentMethods: [
            {
              id: 'pm1',
              type: 'credit_card',
              last4: '4242',
              brand: 'Visa',
              isDefault: true,
              expiryMonth: 12,
              expiryYear: 2025
            },
            {
              id: 'pm2',
              type: 'paypal',
              email: 'john.doe@example.com',
              isDefault: false
            }
          ]
        };

        const mockTransactions = [
          {
            id: 'txn001',
            type: 'credit',
            amount: 199.99,
            description: 'Payment received for Logo Design Service',
            date: '2024-01-20T09:15:00Z',
            status: 'completed',
            orderId: 'ORD-2024-001',
            paymentMethod: 'Credit Card'
          },
          {
            id: 'txn002',
            type: 'debit',
            amount: 49.99,
            description: 'Purchase: Business Plan Template',
            date: '2024-01-19T14:30:00Z',
            status: 'completed',
            orderId: 'ORD-2024-002',
            paymentMethod: 'Wallet Balance'
          },
          {
            id: 'txn003',
            type: 'credit',
            amount: 500.00,
            description: 'Funds added to wallet',
            date: '2024-01-18T11:20:00Z',
            status: 'completed',
            orderId: null,
            paymentMethod: 'Bank Transfer'
          },
          {
            id: 'txn004',
            type: 'debit',
            amount: 29.99,
            description: 'Purchase: Social Media Kit Bundle',
            date: '2024-01-17T16:45:00Z',
            status: 'completed',
            orderId: 'ORD-2024-003',
            paymentMethod: 'PayPal'
          },
          {
            id: 'txn005',
            type: 'credit',
            amount: 299.99,
            description: 'Payment received for SEO Audit Service',
            date: '2024-01-16T13:10:00Z',
            status: 'pending',
            orderId: 'ORD-2024-004',
            paymentMethod: 'Credit Card'
          }
        ];
        
        setProfileData(mockProfileData);
        setWalletData(mockWalletData);
        setTransactions(mockTransactions);
        setEditForm(mockProfileData);
        setLoading(false);
      }, 1000);
    };

    loadUserData();
  }, []);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'wallet', label: 'Wallet', icon: '💰' },
    { id: 'transactions', label: 'Transactions', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    // Simulate profile update - Replace with Firebase update logic
    setLoading(true);
    setTimeout(() => {
      setProfileData(editForm);
      setIsEditing(false);
      setLoading(false);
      console.log('Profile updated:', editForm);
    }, 1000);
  };

  const handleAddFunds = async (e) => {
    e.preventDefault();
    
    if (!addFundsAmount || parseFloat(addFundsAmount) <= 0) return;
    
    // Simulate adding funds - Replace with actual payment processing
    setLoading(true);
    setTimeout(() => {
      const newTransaction = {
        id: `txn${Date.now()}`,
        type: 'credit',
        amount: parseFloat(addFundsAmount),
        description: 'Funds added to wallet',
        date: new Date().toISOString(),
        status: 'completed',
        orderId: null,
        paymentMethod: 'Credit Card'
      };
      
      setTransactions([newTransaction, ...transactions]);
      setWalletData({
        ...walletData,
        balance: walletData.balance + parseFloat(addFundsAmount)
      });
      setShowAddFunds(false);
      setAddFundsAmount('');
      setLoading(false);
      console.log('Funds added:', addFundsAmount);
    }, 1500);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTransactionIcon = (type) => {
    return type === 'credit' ? '💰' : '💸';
  };

  const getTransactionColor = (type) => {
    return type === 'credit' 
      ? 'text-green-600 dark:text-green-400' 
      : 'text-red-600 dark:text-red-400';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  if (loading && Object.keys(profileData).length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mr-6">

                {profileData.avatar && profileData.avatar.startsWith('https://images.unsplash.com') ? '👤' : profileData.avatar}
              </div>
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl font-bold text-gray-900 dark:text-white"
                >
                  {profileData.name}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-gray-600 dark:text-gray-400"
                >
                  {profileData.email}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm text-gray-500 dark:text-gray-500"
                >
                  Member since {new Date(profileData.joinDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                </motion.p>
              </div>
            </div>
            
            <div className="mt-4 sm:mt-0">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${walletData.balance?.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Wallet Balance</p>
                </div>
                <Button
                  onClick={() => setShowAddFunds(true)}
                  className="bg-green-600 text-white hover:bg-green-700 px-6 py-2 rounded-lg"
                >
                  💰 Add Funds
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Profile Info Card */}
              <Card>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Profile Information
                  </h2>
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    {isEditing ? '❌ Cancel' : '✏️ Edit Profile'}
                  </Button>
                </div>

                {isEditing ? (
                  <form onSubmit={handleProfileUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={editForm.name || ''}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={editForm.email || ''}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={editForm.phone || ''}
                          onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Location
                        </label>
                        <input
                          type="text"
                          value={editForm.location || ''}
                          onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Website
                        </label>
                        <input
                          type="url"
                          value={editForm.website || ''}
                          onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Bio
                        </label>
                        <textarea
                          rows={4}
                          value={editForm.bio || ''}
                          onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Tell us about yourself..."
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-end space-x-4">
                      <Button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg disabled:opacity-50"
                      >
                        {loading ? 'Saving...' : 'Save Changes'}
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Full Name</p>
                      <p className="text-gray-900 dark:text-white">{profileData.name}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Email Address</p>
                      <div className="flex items-center space-x-2">
                        <p className="text-gray-900 dark:text-white">{profileData.email}</p>
                        {profileData.emailVerified && (
                          <span className="text-green-500 text-sm">✅ Verified</span>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Phone Number</p>
                      <div className="flex items-center space-x-2">
                        <p className="text-gray-900 dark:text-white">{profileData.phone}</p>
                        {profileData.phoneVerified && (
                          <span className="text-green-500 text-sm">✅ Verified</span>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Location</p>
                      <p className="text-gray-900 dark:text-white">{profileData.location}</p>
                    </div>
                    
                    <div className="md:col-span-2">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Website</p>
                      <a
                        href={profileData.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        {profileData.website}
                      </a>
                    </div>
                    
                    <div className="md:col-span-2">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Bio</p>
                      <p className="text-gray-900 dark:text-white">{profileData.bio}</p>
                    </div>
                  </div>
                )}
              </Card>

              {/* Account Status */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Account Status
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                      <span className="text-green-600 dark:text-green-400">✅</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Email Verified</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Your email is verified</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                      <span className="text-green-600 dark:text-green-400">📱</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Phone Verified</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Your phone is verified</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                      <span className="text-yellow-600 dark:text-yellow-400">🔒</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">2FA Disabled</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400">
                          Enable 2FA
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'wallet' && (
            <motion.div
              key="wallet"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Wallet Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                  <div className="text-center">
                    <div className="text-4xl mb-2">💰</div>
                    <p className="text-blue-100 mb-1">Current Balance</p>
                    <p className="text-3xl font-bold">${walletData.balance?.toFixed(2)}</p>
                  </div>
                </Card>
                
                <Card>
                  <div className="text-center">
                    <div className="text-4xl mb-2">📈</div>
                    <p className="text-gray-600 dark:text-gray-400 mb-1">Total Earnings</p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ${walletData.totalEarnings?.toFixed(2)}
                    </p>
                  </div>
                </Card>
                
                <Card>
                  <div className="text-center">
                    <div className="text-4xl mb-2">💸</div>
                    <p className="text-gray-600 dark:text-gray-400 mb-1">Total Spent</p>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                      ${walletData.totalSpent?.toFixed(2)}
                    </p>
                  </div>
                </Card>
              </div>

              {/* Payment Methods */}
              <Card>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Payment Methods
                  </h3>
                  <Button className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg">
                    💳 Add Payment Method
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {walletData.paymentMethods?.map((method) => (
                    <div key={method.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                          {method.type === 'credit_card' ? '💳' : '🅿️'}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {method.type === 'credit_card' 
                              ? `${method.brand} •••• ${method.last4}`
                              : `PayPal - ${method.email}`
                            }
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {method.type === 'credit_card' 
                              ? `Expires ${method.expiryMonth}/${method.expiryYear}`
                              : 'PayPal Account'
                            }
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        {method.isDefault && (
                          <span className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 text-xs px-2 py-1 rounded-full">
                            Default
                          </span>
                        )}
                        <Button className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200">
                          ⚙️
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'transactions' && (
            <motion.div
              key="transactions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Transaction Filters */}
              <Card>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <div className="flex items-center space-x-4">
                    <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="all">All Transactions</option>
                      <option value="credit">Credits Only</option>
                      <option value="debit">Debits Only</option>
                    </select>
                    
                    <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="all">All Time</option>
                      <option value="week">Last 7 Days</option>
                      <option value="month">Last 30 Days</option>
                      <option value="year">Last Year</option>
                    </select>
                  </div>
                  
                  <Button className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 px-4 py-2 rounded-lg">
                    📊 Export
                  </Button>
                </div>
              </Card>

              {/* Transactions List */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  Recent Transactions
                </h3>
                
                <div className="space-y-4">
                  {transactions.map((transaction, index) => (
                    <motion.div
                      key={transaction.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-xl">
                          {getTransactionIcon(transaction.type)}
                        </div>
                        
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {transaction.description}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                            <span>{formatDate(transaction.date)}</span>
                            <span>•</span>
                            <span>{transaction.paymentMethod}</span>
                            {transaction.orderId && (
                              <>
                                <span>•</span>
                                <span>{transaction.orderId}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className={`text-lg font-semibold ${getTransactionColor(transaction.type)}`}>
                          {transaction.type === 'credit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                        </p>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                          {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-6 text-center">
                  <Button className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                    Load More Transactions
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Notification Settings */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  Notification Preferences
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Email Notifications</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Receive notifications via email</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">SMS Notifications</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Receive notifications via SMS</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Push Notifications</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Receive push notifications</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </Card>

              {/* Privacy Settings */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  Privacy Settings
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Profile Visibility</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Make your profile visible to others</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Show Email</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Display email on public profile</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Show Phone</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Display phone on public profile</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </Card>

              {/* Security Settings */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  Security Settings
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</p>
                    </div>
                    <Button className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg">
                      Enable 2FA
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Change Password</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Update your account password</p>
                    </div>
                    <Button className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-lg">
                      Change
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Login Sessions</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Manage your active sessions</p>
                    </div>
                    <Button className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-lg">
                      Manage
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Danger Zone */}
              <Card className="border-red-200 dark:border-red-800">
                <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-6">
                  Danger Zone
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Delete Account</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Permanently delete your account and all data</p>
                    </div>
                    <Button className="bg-red-600 text-white hover:bg-red-700 px-4 py-2 rounded-lg">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Funds Modal */}
      <AnimatePresence>
        {showAddFunds && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
            onClick={() => setShowAddFunds(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Add Funds to Wallet
                  </h2>
                  <Button
                    onClick={() => setShowAddFunds(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </Button>
                </div>
                
                <form onSubmit={handleAddFunds} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Amount (USD)
                    </label>
                    <input
                      type="number"
                      min="10"
                      max="10000"
                      step="0.01"
                      value={addFundsAmount}
                      onChange={(e) => setAddFundsAmount(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter amount"
                      required
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Minimum: $10, Maximum: $10,000
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Payment Method
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="credit_card">Credit Card (Visa •••• 4242)</option>
                      <option value="paypal">PayPal</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center justify-end space-x-4">
                    <Button
                      type="button"
                      onClick={() => setShowAddFunds(false)}
                      className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading || !addFundsAmount || parseFloat(addFundsAmount) < 10}
                      className="bg-green-600 text-white hover:bg-green-700 px-6 py-2 rounded-lg disabled:opacity-50"
                    >
                      {loading ? 'Processing...' : `Add $${addFundsAmount || '0'}`}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserProfile;