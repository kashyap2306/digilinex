import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card, { StatsCard } from '../Common/Card';
import Modal from '../Common/Modal';
import Button from '../Common/Button';
import { 
  createWalletWithdrawal, 
  getWalletWithdrawals, 
  updateWithdrawalStatus 
} from '../../firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';

const ManageWithdrawals = () => {
  const { currentUser } = useAuth();
  const [withdrawals, setWithdrawals] = useState([]);
  const [filteredWithdrawals, setFilteredWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [withdrawalsPerPage] = useState(10);

  // Mock data for demonstration
  useEffect(() => {
    loadMockData();
  }, []);

  useEffect(() => {
    filterWithdrawals();
  }, [withdrawals, searchTerm, filterStatus]);

  const loadMockData = () => {
    const mockWithdrawals = [
      {
        id: 'wd_001',
        userId: 'user_001',
        userName: 'John Doe',
        userEmail: 'john@example.com',
        amount: 500.00,
        currency: 'INR',
        method: 'bank_transfer',
        bankDetails: {
          accountNumber: '****1234',
          ifscCode: 'HDFC0001234',
          accountHolderName: 'John Doe',
          bankName: 'HDFC Bank'
        },
        status: 'pending',
        requestedAt: new Date('2024-01-20T10:30:00'),
        reason: 'Monthly commission withdrawal',
        walletBalance: 1250.50,
        availableBalance: 1250.50
      },
      {
        id: 'wd_002',
        userId: 'user_002',
        userName: 'Sarah Johnson',
        userEmail: 'sarah@example.com',
        amount: 750.00,
        currency: 'INR',
        method: 'upi',
        upiDetails: {
          upiId: 'sarah@paytm',
          name: 'Sarah Johnson'
        },
        status: 'approved',
        requestedAt: new Date('2024-01-18T14:20:00'),
        approvedAt: new Date('2024-01-19T09:15:00'),
        approvedBy: 'admin_001',
        reason: 'Affiliate commission withdrawal',
        walletBalance: 1500.00,
        availableBalance: 750.00,
        transactionId: 'TXN123456789'
      },
      {
        id: 'wd_003',
        userId: 'user_003',
        userName: 'Mike Chen',
        userEmail: 'mike@example.com',
        amount: 300.00,
        currency: 'INR',
        method: 'bank_transfer',
        bankDetails: {
          accountNumber: '****5678',
          ifscCode: 'ICICI0005678',
          accountHolderName: 'Mike Chen',
          bankName: 'ICICI Bank'
        },
        status: 'rejected',
        requestedAt: new Date('2024-01-15T16:45:00'),
        rejectedAt: new Date('2024-01-16T11:30:00'),
        rejectedBy: 'admin_001',
        rejectionReason: 'Insufficient minimum withdrawal amount',
        reason: 'Emergency withdrawal',
        walletBalance: 300.00,
        availableBalance: 300.00
      },
      {
        id: 'wd_004',
        userId: 'user_004',
        userName: 'Lisa Wang',
        userEmail: 'lisa@example.com',
        amount: 1000.00,
        currency: 'INR',
        method: 'bank_transfer',
        bankDetails: {
          accountNumber: '****9012',
          ifscCode: 'SBI0009012',
          accountHolderName: 'Lisa Wang',
          bankName: 'State Bank of India'
        },
        status: 'processing',
        requestedAt: new Date('2024-01-19T12:00:00'),
        approvedAt: new Date('2024-01-20T08:30:00'),
        approvedBy: 'admin_001',
        reason: 'Quarterly commission withdrawal',
        walletBalance: 2500.00,
        availableBalance: 1500.00,
        transactionId: 'TXN987654321'
      }
    ];

    setWithdrawals(mockWithdrawals);
    setLoading(false);
  };

  const filterWithdrawals = () => {
    let filtered = withdrawals;

    if (searchTerm) {
      filtered = filtered.filter(withdrawal =>
        withdrawal.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        withdrawal.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        withdrawal.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(withdrawal => withdrawal.status === filterStatus);
    }

    setFilteredWithdrawals(filtered);
  };

  const handleApproveWithdrawal = async (withdrawalId) => {
    setProcessing(true);
    try {
      const transactionId = `TXN${Date.now()}`;
      
      // Update withdrawal status
      await updateWithdrawalStatus(withdrawalId, 'approved', currentUser.uid, transactionId);
      
      // Update local state
      setWithdrawals(prev => prev.map(w => 
        w.id === withdrawalId 
          ? { 
              ...w, 
              status: 'approved', 
              approvedAt: new Date(), 
              approvedBy: currentUser.uid,
              transactionId 
            }
          : w
      ));
      
      alert('Withdrawal approved successfully!');
    } catch (error) {
      console.error('Error approving withdrawal:', error);
      alert('Failed to approve withdrawal. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const handleRejectWithdrawal = async (withdrawalId, reason) => {
    setProcessing(true);
    try {
      // Update withdrawal status
      await updateWithdrawalStatus(withdrawalId, 'rejected', currentUser.uid, null, reason);
      
      // Update local state
      setWithdrawals(prev => prev.map(w => 
        w.id === withdrawalId 
          ? { 
              ...w, 
              status: 'rejected', 
              rejectedAt: new Date(), 
              rejectedBy: currentUser.uid,
              rejectionReason: reason 
            }
          : w
      ));
      
      alert('Withdrawal rejected.');
    } catch (error) {
      console.error('Error rejecting withdrawal:', error);
      alert('Failed to reject withdrawal. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMethodIcon = (method) => {
    switch (method) {
      case 'bank_transfer': return '🏦';
      case 'upi': return '📱';
      case 'paypal': return '💳';
      default: return '💰';
    }
  };

  const stats = {
    totalWithdrawals: withdrawals.length,
    pendingWithdrawals: withdrawals.filter(w => w.status === 'pending').length,
    approvedWithdrawals: withdrawals.filter(w => w.status === 'approved' || w.status === 'processing' || w.status === 'completed').length,
    rejectedWithdrawals: withdrawals.filter(w => w.status === 'rejected').length,
    totalAmount: withdrawals.reduce((sum, w) => sum + w.amount, 0)
  };

  // Pagination
  const indexOfLastWithdrawal = currentPage * withdrawalsPerPage;
  const indexOfFirstWithdrawal = indexOfLastWithdrawal - withdrawalsPerPage;
  const currentWithdrawals = filteredWithdrawals.slice(indexOfFirstWithdrawal, indexOfLastWithdrawal);
  const totalPages = Math.ceil(filteredWithdrawals.length / withdrawalsPerPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Withdrawal Requests</h1>
          <p className="text-gray-600 mt-1">Review and process wallet withdrawal requests</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatsCard
          title="Total Requests"
          value={stats.totalWithdrawals}
          icon="📋"
          color="blue"
        />
        <StatsCard
          title="Pending"
          value={stats.pendingWithdrawals}
          icon="⏳"
          color="yellow"
        />
        <StatsCard
          title="Approved"
          value={stats.approvedWithdrawals}
          icon="✅"
          color="green"
        />
        <StatsCard
          title="Rejected"
          value={stats.rejectedWithdrawals}
          icon="❌"
          color="red"
        />
        <StatsCard
          title="Total Amount"
          value={`₹${stats.totalAmount.toFixed(2)}`}
          icon="💰"
          color="purple"
        />
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Withdrawals
            </label>
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Withdrawals Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Method
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Requested
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentWithdrawals.map((withdrawal) => (
                <motion.tr
                  key={withdrawal.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {withdrawal.userName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {withdrawal.userEmail}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      ₹{withdrawal.amount.toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-500">
                      {withdrawal.currency}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="mr-2">{getMethodIcon(withdrawal.method)}</span>
                      <span className="text-sm text-gray-900 capitalize">
                        {withdrawal.method.replace('_', ' ')}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(withdrawal.status)}`}>
                      {withdrawal.status.charAt(0).toUpperCase() + withdrawal.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {withdrawal.requestedAt.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => {
                        setSelectedWithdrawal(withdrawal);
                        setShowDetailsModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      View Details
                    </button>
                    {withdrawal.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApproveWithdrawal(withdrawal.id)}
                          disabled={processing}
                          className="text-green-600 hover:text-green-900 disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            const reason = prompt('Enter rejection reason:');
                            if (reason) {
                              handleRejectWithdrawal(withdrawal.id, reason);
                            }
                          }}
                          disabled={processing}
                          className="text-red-600 hover:text-red-900 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-3 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing {indexOfFirstWithdrawal + 1} to {Math.min(indexOfLastWithdrawal, filteredWithdrawals.length)} of {filteredWithdrawals.length} withdrawals
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="secondary"
                  size="small"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </Button>
                {[...Array(totalPages)].map((_, i) => (
                  <Button
                    key={i + 1}
                    variant={currentPage === i + 1 ? "primary" : "secondary"}
                    size="small"
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant="secondary"
                  size="small"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Withdrawal Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title={selectedWithdrawal ? `Withdrawal Request - ${selectedWithdrawal.id}` : 'Withdrawal Details'}
        size="large"
      >
        {selectedWithdrawal && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">User Information</h4>
                <div className="space-y-2">
                  <p><span className="font-medium">Name:</span> {selectedWithdrawal.userName}</p>
                  <p><span className="font-medium">Email:</span> {selectedWithdrawal.userEmail}</p>
                  <p><span className="font-medium">User ID:</span> {selectedWithdrawal.userId}</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Withdrawal Details</h4>
                <div className="space-y-2">
                  <p><span className="font-medium">Amount:</span> ₹{selectedWithdrawal.amount.toFixed(2)}</p>
                  <p><span className="font-medium">Currency:</span> {selectedWithdrawal.currency}</p>
                  <p><span className="font-medium">Method:</span> {selectedWithdrawal.method.replace('_', ' ').toUpperCase()}</p>
                  <p><span className="font-medium">Status:</span> 
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedWithdrawal.status)}`}>
                      {selectedWithdrawal.status.charAt(0).toUpperCase() + selectedWithdrawal.status.slice(1)}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Payment Details</h4>
              {selectedWithdrawal.method === 'bank_transfer' && selectedWithdrawal.bankDetails && (
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <p><span className="font-medium">Account Holder:</span> {selectedWithdrawal.bankDetails.accountHolderName}</p>
                  <p><span className="font-medium">Account Number:</span> {selectedWithdrawal.bankDetails.accountNumber}</p>
                  <p><span className="font-medium">IFSC Code:</span> {selectedWithdrawal.bankDetails.ifscCode}</p>
                  <p><span className="font-medium">Bank Name:</span> {selectedWithdrawal.bankDetails.bankName}</p>
                </div>
              )}
              {selectedWithdrawal.method === 'upi' && selectedWithdrawal.upiDetails && (
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <p><span className="font-medium">UPI ID:</span> {selectedWithdrawal.upiDetails.upiId}</p>
                  <p><span className="font-medium">Name:</span> {selectedWithdrawal.upiDetails.name}</p>
                </div>
              )}
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Wallet Information</h4>
              <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                <p><span className="font-medium">Wallet Balance:</span> ₹{selectedWithdrawal.walletBalance.toFixed(2)}</p>
                <p><span className="font-medium">Available Balance:</span> ₹{selectedWithdrawal.availableBalance.toFixed(2)}</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Request Information</h4>
              <div className="space-y-2">
                <p><span className="font-medium">Requested At:</span> {selectedWithdrawal.requestedAt.toLocaleString()}</p>
                <p><span className="font-medium">Reason:</span> {selectedWithdrawal.reason}</p>
                {selectedWithdrawal.transactionId && (
                  <p><span className="font-medium">Transaction ID:</span> {selectedWithdrawal.transactionId}</p>
                )}
              </div>
            </div>

            {selectedWithdrawal.status !== 'pending' && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Processing Details</h4>
                <div className="space-y-2">
                  {selectedWithdrawal.approvedAt && (
                    <p><span className="font-medium">Approved At:</span> {selectedWithdrawal.approvedAt.toLocaleString()}</p>
                  )}
                  {selectedWithdrawal.rejectedAt && (
                    <p><span className="font-medium">Rejected At:</span> {selectedWithdrawal.rejectedAt.toLocaleString()}</p>
                  )}
                  {selectedWithdrawal.rejectionReason && (
                    <p><span className="font-medium">Rejection Reason:</span> {selectedWithdrawal.rejectionReason}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ManageWithdrawals;