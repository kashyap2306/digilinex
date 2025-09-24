import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BanknotesIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  EyeIcon,
  CurrencyRupeeIcon,
  UserIcon,
  CalendarIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { getAllWithdrawalRequests, processWithdrawalRequest } from '../../services/withdrawalService';

const WithdrawalRequestsAdmin = () => {
  const [withdrawalRequests, setWithdrawalRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [processing, setProcessing] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');

  // Mock admin user
  const adminUser = {
    id: 'admin123',
    name: 'Admin User',
    email: 'admin@digilinex.com'
  };

  useEffect(() => {
    fetchWithdrawalRequests();
  }, []);

  useEffect(() => {
    filterRequests();
  }, [withdrawalRequests, activeFilter]);

  const fetchWithdrawalRequests = async () => {
    setLoading(true);
    try {
      const requests = await getAllWithdrawalRequests();
      setWithdrawalRequests(requests);
    } catch (error) {
      console.error('Error fetching withdrawal requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterRequests = () => {
    let filtered = withdrawalRequests;
    
    if (activeFilter !== 'all') {
      filtered = withdrawalRequests.filter(request => request.status === activeFilter);
    }
    
    setFilteredRequests(filtered);
  };

  const handleProcessRequest = async (withdrawalId, action) => {
    setProcessing(withdrawalId);
    
    try {
      const result = await processWithdrawalRequest(
        withdrawalId,
        action,
        adminUser.id,
        adminNotes
      );

      if (result.success) {
        // Update the request in the list
        setWithdrawalRequests(prev => 
          prev.map(request => 
            request.id === withdrawalId 
              ? { 
                  ...request, 
                  status: action === 'approve' ? 'approved' : 'rejected',
                  processedAt: new Date(),
                  processedBy: adminUser.id,
                  adminNotes
                }
              : request
          )
        );

        // Close modal and reset notes
        setShowModal(false);
        setSelectedRequest(null);
        setAdminNotes('');

        // Show success message
        alert(`Withdrawal request ${action === 'approve' ? 'approved' : 'rejected'} successfully!`);
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error('Error processing withdrawal request:', error);
      alert('An error occurred while processing the request.');
    } finally {
      setProcessing(null);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <ClockIcon className="w-5 h-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'rejected':
        return <XCircleIcon className="w-5 h-5 text-red-500" />;
      default:
        return <ClockIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatCurrency = (amount, currency) => {
    if (currency === 'INR') {
      return `₹${amount.toLocaleString('en-IN')}`;
    } else {
      return `${amount.toFixed(4)} USDT`;
    }
  };

  const filters = [
    { id: 'all', name: 'All Requests', count: withdrawalRequests.length },
    { id: 'pending', name: 'Pending', count: withdrawalRequests.filter(r => r.status === 'pending').length },
    { id: 'approved', name: 'Approved', count: withdrawalRequests.filter(r => r.status === 'approved').length },
    { id: 'rejected', name: 'Rejected', count: withdrawalRequests.filter(r => r.status === 'rejected').length }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white mb-2">Loading Withdrawal Requests</h2>
          <p className="text-gray-400">Fetching latest data...</p>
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
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <BanknotesIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Withdrawal Requests</h1>
                <p className="text-gray-400">Manage user withdrawal requests and approvals</p>
              </div>
            </div>

            <button
              onClick={fetchWithdrawalRequests}
              disabled={loading}
              className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowPathIcon className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="crypto-card p-1">
            <div className="flex space-x-1 overflow-x-auto">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 whitespace-nowrap ${
                    activeFilter === filter.id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <span>{filter.name}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    activeFilter === filter.id 
                      ? 'bg-white bg-opacity-20' 
                      : 'bg-gray-700'
                  }`}>
                    {filter.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Requests List */}
        <div className="crypto-card">
          {filteredRequests.length === 0 ? (
            <div className="text-center py-12">
              <BanknotesIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Withdrawal Requests</h3>
              <p className="text-gray-400">
                {activeFilter === 'all' 
                  ? 'No withdrawal requests found.' 
                  : `No ${activeFilter} withdrawal requests found.`
                }
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">User</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Amount</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Method</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Status</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Requested</th>
                    <th className="text-left py-4 px-6 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRequests.map((request) => (
                    <motion.tr
                      key={request.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                            <UserIcon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-white font-medium">{request.userName}</p>
                            <p className="text-gray-400 text-sm">{request.userEmail}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="text-white font-semibold">
                            {formatCurrency(request.amount, request.currency)}
                          </p>
                          <p className="text-gray-400 text-sm">
                            Net: {formatCurrency(request.netAmount, request.currency)}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          {request.currency === 'INR' ? (
                            <CurrencyRupeeIcon className="w-5 h-5 text-green-400" />
                          ) : (
                            <BanknotesIcon className="w-5 h-5 text-yellow-400" />
                          )}
                          <span className="text-white capitalize">{request.method}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(request.status)}
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(request.status)}`}>
                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2 text-gray-400">
                          <CalendarIcon className="w-4 h-4" />
                          <span className="text-sm">
                            {new Date(request.requestedAt).toLocaleDateString('en-IN')}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setSelectedRequest(request);
                              setShowModal(true);
                            }}
                            className="flex items-center space-x-1 bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded-lg transition-colors"
                          >
                            <EyeIcon className="w-4 h-4" />
                            <span className="hidden md:inline">View</span>
                          </button>
                          
                          {request.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleProcessRequest(request.id, 'approve')}
                                disabled={processing === request.id}
                                className="flex items-center space-x-1 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 text-white px-3 py-2 rounded-lg transition-colors"
                              >
                                <CheckCircleIcon className="w-4 h-4" />
                                <span className="hidden md:inline">Approve</span>
                              </button>
                              
                              <button
                                onClick={() => handleProcessRequest(request.id, 'reject')}
                                disabled={processing === request.id}
                                className="flex items-center space-x-1 bg-red-600 hover:bg-red-500 disabled:bg-gray-600 text-white px-3 py-2 rounded-lg transition-colors"
                              >
                                <XCircleIcon className="w-4 h-4" />
                                <span className="hidden md:inline">Reject</span>
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Request Details Modal */}
        <AnimatePresence>
          {showModal && selectedRequest && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setShowModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-gray-800 rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Withdrawal Request Details</h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <XCircleIcon className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* User Info */}
                  <div className="crypto-card p-4">
                    <h3 className="text-lg font-semibold text-white mb-3">User Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-400 text-sm">Name</p>
                        <p className="text-white font-medium">{selectedRequest.userName}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Email</p>
                        <p className="text-white font-medium">{selectedRequest.userEmail}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">User ID</p>
                        <p className="text-white font-medium font-mono">{selectedRequest.userId}</p>
                      </div>
                    </div>
                  </div>

                  {/* Withdrawal Details */}
                  <div className="crypto-card p-4">
                    <h3 className="text-lg font-semibold text-white mb-3">Withdrawal Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-400 text-sm">Amount</p>
                        <p className="text-white font-semibold text-lg">
                          {formatCurrency(selectedRequest.amount, selectedRequest.currency)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Fees</p>
                        <p className="text-red-400 font-medium">
                          -{formatCurrency(selectedRequest.fees, selectedRequest.currency)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Net Amount</p>
                        <p className="text-green-400 font-semibold">
                          {formatCurrency(selectedRequest.netAmount, selectedRequest.currency)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Method</p>
                        <p className="text-white font-medium capitalize">{selectedRequest.method}</p>
                      </div>
                    </div>
                  </div>

                  {/* Account Details */}
                  <div className="crypto-card p-4">
                    <h3 className="text-lg font-semibold text-white mb-3">Account Details</h3>
                    <div className="space-y-2">
                      {Object.entries(selectedRequest.accountDetails || {}).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-white font-mono">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Status & Timing */}
                  <div className="crypto-card p-4">
                    <h3 className="text-lg font-semibold text-white mb-3">Status & Timing</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-400 text-sm">Status</p>
                        <div className="flex items-center space-x-2 mt-1">
                          {getStatusIcon(selectedRequest.status)}
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(selectedRequest.status)}`}>
                            {selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Requested At</p>
                        <p className="text-white font-medium">
                          {new Date(selectedRequest.requestedAt).toLocaleString('en-IN')}
                        </p>
                      </div>
                      {selectedRequest.processedAt && (
                        <div>
                          <p className="text-gray-400 text-sm">Processed At</p>
                          <p className="text-white font-medium">
                            {new Date(selectedRequest.processedAt).toLocaleString('en-IN')}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Admin Actions */}
                  {selectedRequest.status === 'pending' && (
                    <div className="crypto-card p-4">
                      <h3 className="text-lg font-semibold text-white mb-3">Admin Actions</h3>
                      
                      <div className="mb-4">
                        <label className="block text-gray-400 text-sm mb-2">Admin Notes (Optional)</label>
                        <textarea
                          value={adminNotes}
                          onChange={(e) => setAdminNotes(e.target.value)}
                          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                          rows="3"
                          placeholder="Add notes for the user (optional)..."
                        />
                      </div>

                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleProcessRequest(selectedRequest.id, 'approve')}
                          disabled={processing === selectedRequest.id}
                          className="flex items-center space-x-2 bg-green-600 hover:bg-green-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors flex-1"
                        >
                          <CheckCircleIcon className="w-5 h-5" />
                          <span>Approve Withdrawal</span>
                        </button>
                        
                        <button
                          onClick={() => handleProcessRequest(selectedRequest.id, 'reject')}
                          disabled={processing === selectedRequest.id}
                          className="flex items-center space-x-2 bg-red-600 hover:bg-red-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors flex-1"
                        >
                          <XCircleIcon className="w-5 h-5" />
                          <span>Reject Withdrawal</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Admin Notes (if processed) */}
                  {selectedRequest.adminNotes && (
                    <div className="crypto-card p-4">
                      <h3 className="text-lg font-semibold text-white mb-3">Admin Notes</h3>
                      <p className="text-gray-300">{selectedRequest.adminNotes}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WithdrawalRequestsAdmin;