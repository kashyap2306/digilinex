import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card, { StatsCard } from '../Common/Card';
import Modal from '../Common/Modal';
import Button from '../Common/Button';
import { 
  createAffiliateRequest, 
  getAffiliateRequests, 
  updateAffiliateRequestStatus,
  updateUserAffiliateStatus 
} from '../../firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';

const ManageAffiliateRequests = () => {
  const { currentUser } = useAuth();
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [requestsPerPage] = useState(10);

  // Mock data for demonstration
  useEffect(() => {
    loadMockData();
  }, []);

  useEffect(() => {
    filterRequests();
  }, [requests, searchTerm, filterStatus]);

  const loadMockData = () => {
    const mockRequests = [
      {
        id: 'req_001',
        userId: 'user_001',
        userName: 'John Doe',
        userEmail: 'john@example.com',
        userPhone: '+1234567890',
        businessName: 'Tech Solutions Inc',
        businessType: 'Technology',
        website: 'https://techsolutions.com',
        experience: '5+ years in digital marketing',
        marketingChannels: ['Social Media', 'Email Marketing', 'Content Marketing'],
        expectedMonthlyReferrals: 50,
        motivation: 'I have a strong network in the tech industry and believe I can bring quality referrals to DigilineX.',
        status: 'pending',
        submittedAt: new Date('2024-01-15T10:30:00'),
        documents: [
          { name: 'Business License', url: '/documents/business-license.pdf' },
          { name: 'Tax Certificate', url: '/documents/tax-cert.pdf' }
        ]
      },
      {
        id: 'req_002',
        userId: 'user_002',
        userName: 'Sarah Johnson',
        userEmail: 'sarah@example.com',
        userPhone: '+1234567891',
        businessName: 'Digital Marketing Pro',
        businessType: 'Marketing Agency',
        website: 'https://digitalmarketingpro.com',
        experience: '3+ years in affiliate marketing',
        marketingChannels: ['Google Ads', 'Facebook Ads', 'Influencer Marketing'],
        expectedMonthlyReferrals: 30,
        motivation: 'I specialize in performance marketing and have successfully managed affiliate programs for multiple companies.',
        status: 'approved',
        submittedAt: new Date('2024-01-10T14:20:00'),
        approvedAt: new Date('2024-01-12T09:15:00'),
        approvedBy: 'admin_001',
        documents: [
          { name: 'Portfolio', url: '/documents/portfolio.pdf' }
        ]
      },
      {
        id: 'req_003',
        userId: 'user_003',
        userName: 'Mike Chen',
        userEmail: 'mike@example.com',
        userPhone: '+1234567892',
        businessName: 'Growth Hackers',
        businessType: 'Consulting',
        website: 'https://growthhackers.com',
        experience: '2+ years in growth marketing',
        marketingChannels: ['SEO', 'Content Marketing', 'Webinars'],
        expectedMonthlyReferrals: 25,
        motivation: 'I have experience in B2B lead generation and want to expand into affiliate marketing.',
        status: 'rejected',
        submittedAt: new Date('2024-01-08T16:45:00'),
        rejectedAt: new Date('2024-01-09T11:30:00'),
        rejectedBy: 'admin_001',
        rejectionReason: 'Insufficient experience in affiliate marketing',
        documents: []
      }
    ];

    setRequests(mockRequests);
    setLoading(false);
  };

  const filterRequests = () => {
    let filtered = requests;

    if (searchTerm) {
      filtered = filtered.filter(request =>
        request.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.businessName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(request => request.status === filterStatus);
    }

    setFilteredRequests(filtered);
  };

  const handleApproveRequest = async (requestId) => {
    setProcessing(true);
    try {
      const request = requests.find(r => r.id === requestId);
      
      // Update request status
      await updateAffiliateRequestStatus(requestId, 'approved', currentUser.uid);
      
      // Update user affiliate status
      await updateUserAffiliateStatus(request.userId, true);
      
      // Update local state
      setRequests(prev => prev.map(r => 
        r.id === requestId 
          ? { ...r, status: 'approved', approvedAt: new Date(), approvedBy: currentUser.uid }
          : r
      ));
      
      alert('Affiliate request approved successfully!');
    } catch (error) {
      console.error('Error approving request:', error);
      alert('Failed to approve request. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const handleRejectRequest = async (requestId, reason) => {
    setProcessing(true);
    try {
      // Update request status
      await updateAffiliateRequestStatus(requestId, 'rejected', currentUser.uid, reason);
      
      // Update local state
      setRequests(prev => prev.map(r => 
        r.id === requestId 
          ? { 
              ...r, 
              status: 'rejected', 
              rejectedAt: new Date(), 
              rejectedBy: currentUser.uid,
              rejectionReason: reason 
            }
          : r
      ));
      
      alert('Affiliate request rejected.');
    } catch (error) {
      console.error('Error rejecting request:', error);
      alert('Failed to reject request. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    totalRequests: requests.length,
    pendingRequests: requests.filter(r => r.status === 'pending').length,
    approvedRequests: requests.filter(r => r.status === 'approved').length,
    rejectedRequests: requests.filter(r => r.status === 'rejected').length
  };

  // Pagination
  const indexOfLastRequest = currentPage * requestsPerPage;
  const indexOfFirstRequest = indexOfLastRequest - requestsPerPage;
  const currentRequests = filteredRequests.slice(indexOfFirstRequest, indexOfLastRequest);
  const totalPages = Math.ceil(filteredRequests.length / requestsPerPage);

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
          <h1 className="text-3xl font-bold text-gray-900">Affiliate Requests</h1>
          <p className="text-gray-600 mt-1">Review and manage affiliate program applications</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Requests"
          value={stats.totalRequests}
          icon="📋"
          color="blue"
        />
        {/* <StatsCard
          title="Pending Review"
          value={stats.pendingRequests}
          icon="⏳"
          color="yellow"
        /> */}
        <StatsCard
          title="Approved"
          value={stats.approvedRequests}
          icon="✅"
          color="green"
        />
        <StatsCard
          title="Rejected"
          value={stats.rejectedRequests}
          icon="❌"
          color="red"
        />
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Requests
            </label>
            <input
              type="text"
              placeholder="Search by name, email, or business..."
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
              {/* <option value="pending">Pending</option> */}
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Requests Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applicant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Business
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Expected Referrals
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentRequests.map((request) => (
                <motion.tr
                  key={request.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {request.userName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {request.userEmail}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {request.businessName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {request.businessType}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {request.expectedMonthlyReferrals}/month
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(request.status)}`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {request.submittedAt.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => {
                        setSelectedRequest(request);
                        setShowDetailsModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      View Details
                    </button>
                    {request.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApproveRequest(request.id)}
                          disabled={processing}
                          className="text-green-600 hover:text-green-900 disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            const reason = prompt('Enter rejection reason:');
                            if (reason) {
                              handleRejectRequest(request.id, reason);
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
                Showing {indexOfFirstRequest + 1} to {Math.min(indexOfLastRequest, filteredRequests.length)} of {filteredRequests.length} requests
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

      {/* Request Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title={selectedRequest ? `Affiliate Request - ${selectedRequest.userName}` : 'Request Details'}
        size="large"
      >
        {selectedRequest && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Applicant Information</h4>
                <div className="space-y-2">
                  <p><span className="font-medium">Name:</span> {selectedRequest.userName}</p>
                  <p><span className="font-medium">Email:</span> {selectedRequest.userEmail}</p>
                  <p><span className="font-medium">Phone:</span> {selectedRequest.userPhone}</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Business Information</h4>
                <div className="space-y-2">
                  <p><span className="font-medium">Business Name:</span> {selectedRequest.businessName}</p>
                  <p><span className="font-medium">Business Type:</span> {selectedRequest.businessType}</p>
                  <p><span className="font-medium">Website:</span> 
                    <a href={selectedRequest.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-1">
                      {selectedRequest.website}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Marketing Details</h4>
              <div className="space-y-2">
                <p><span className="font-medium">Experience:</span> {selectedRequest.experience}</p>
                <p><span className="font-medium">Marketing Channels:</span> {selectedRequest.marketingChannels.join(', ')}</p>
                <p><span className="font-medium">Expected Monthly Referrals:</span> {selectedRequest.expectedMonthlyReferrals}</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Motivation</h4>
              <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedRequest.motivation}</p>
            </div>

            {selectedRequest.documents.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Documents</h4>
                <div className="space-y-2">
                  {selectedRequest.documents.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="text-blue-600">📄</span>
                      <a href={doc.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        {doc.name}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedRequest.status !== 'pending' && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Decision Details</h4>
                <div className="space-y-2">
                  <p><span className="font-medium">Status:</span> 
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedRequest.status)}`}>
                      {selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1)}
                    </span>
                  </p>
                  {selectedRequest.approvedAt && (
                    <p><span className="font-medium">Approved At:</span> {selectedRequest.approvedAt.toLocaleString()}</p>
                  )}
                  {selectedRequest.rejectedAt && (
                    <p><span className="font-medium">Rejected At:</span> {selectedRequest.rejectedAt.toLocaleString()}</p>
                  )}
                  {selectedRequest.rejectionReason && (
                    <p><span className="font-medium">Rejection Reason:</span> {selectedRequest.rejectionReason}</p>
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

export default ManageAffiliateRequests;