import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  UserIcon,
  PhoneIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  EyeIcon,
  BellIcon
} from '@heroicons/react/24/outline';

const AffiliateRequestsAdmin = () => {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [filter, setFilter] = useState('all'); // all, pending, approved, rejected
  const [loading, setLoading] = useState(true);

  // Mock data - in real app, this would come from your backend
  useEffect(() => {
    const mockRequests = [
      {
        id: 'req_001',
        userId: 'user_123',
        fullName: 'John Doe',
        email: 'john@example.com',
        phoneNumber: '+1234567890',
        platforms: ['WhatsApp', 'Instagram', 'Twitter', 'LinkedIn'],
        marketingExperience: 'Intermediate',
        expectedEarnings: '$500-1000/month',
        additionalInfo: 'I have been working in digital marketing for 3 years and have a strong social media presence.',
        status: 'pending',
        submittedAt: new Date('2024-01-15T10:30:00'),
        reviewedAt: null,
        reviewedBy: null
      },
      {
        id: 'req_002',
        userId: 'user_456',
        fullName: 'Sarah Johnson',
        email: 'sarah@example.com',
        phoneNumber: '+1987654321',
        platforms: ['Instagram', 'TikTok', 'YouTube'],
        marketingExperience: 'Advanced',
        expectedEarnings: '$1000-2000/month',
        additionalInfo: 'Influencer with 50K+ followers across platforms. Experienced in crypto and tech promotions.',
        status: 'approved',
        submittedAt: new Date('2024-01-14T14:20:00'),
        reviewedAt: new Date('2024-01-14T16:45:00'),
        reviewedBy: 'admin_001'
      },
      {
        id: 'req_003',
        userId: 'user_789',
        fullName: 'Mike Chen',
        email: 'mike@example.com',
        phoneNumber: '+1122334455',
        platforms: ['Reddit', 'Discord', 'Telegram'],
        marketingExperience: 'Beginner',
        expectedEarnings: '$200-500/month',
        additionalInfo: 'New to affiliate marketing but very active in crypto communities.',
        status: 'pending',
        submittedAt: new Date('2024-01-16T09:15:00'),
        reviewedAt: null,
        reviewedBy: null
      }
    ];

    setTimeout(() => {
      setRequests(mockRequests);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredRequests = requests.filter(request => {
    if (filter === 'all') return true;
    return request.status === filter;
  });

  const handleApprove = (requestId) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId 
        ? { 
            ...req, 
            status: 'approved', 
            reviewedAt: new Date(),
            reviewedBy: 'current_admin' 
          }
        : req
    ));
    
    // In real app, send notification to user
    console.log(`Approved affiliate request: ${requestId}`);
  };

  const handleReject = (requestId) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId 
        ? { 
            ...req, 
            status: 'rejected', 
            reviewedAt: new Date(),
            reviewedBy: 'current_admin' 
          }
        : req
    ));
    
    // In real app, send notification to user
    console.log(`Rejected affiliate request: ${requestId}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-400 bg-yellow-400/10';
      case 'approved': return 'text-green-400 bg-green-400/10';
      case 'rejected': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <ClockIcon className="w-4 h-4" />;
      case 'approved': return <CheckCircleIcon className="w-4 h-4" />;
      case 'rejected': return <XCircleIcon className="w-4 h-4" />;
      default: return <ClockIcon className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center">
            <BellIcon className="w-8 h-8 text-cyan-400 mr-3" />
            Affiliate Requests
          </h1>
          <p className="text-gray-400 mt-1">Manage affiliate partner applications</p>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex space-x-2">
          {['all', 'pending', 'approved', 'rejected'].map((filterOption) => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                filter === filterOption
                  ? 'bg-cyan-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
              <span className="ml-2 px-2 py-1 bg-gray-700 rounded-full text-xs">
                {filterOption === 'all' ? requests.length : requests.filter(r => r.status === filterOption).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Requests List */}
      <div className="grid gap-4">
        <AnimatePresence>
          {filteredRequests.map((request) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="crypto-card p-6 hover:border-cyan-400/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-white" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white">{request.fullName}</h3>
                    <p className="text-gray-400 text-sm">{request.email}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-gray-500">
                        Submitted: {request.submittedAt.toLocaleDateString()}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {getStatusIcon(request.status)}
                        <span className="ml-1">{request.status.charAt(0).toUpperCase() + request.status.slice(1)}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setSelectedRequest(request);
                      setIsDetailModalOpen(true);
                    }}
                    className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <EyeIcon className="w-5 h-5 text-gray-300" />
                  </button>
                  
                  {request.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(request.id)}
                        className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(request.id)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Quick Info */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <PhoneIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">{request.phoneNumber}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <GlobeAltIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">{request.platforms.length} platforms</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ChatBubbleLeftRightIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">{request.marketingExperience} experience</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredRequests.length === 0 && (
        <div className="text-center py-12">
          <BellIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-400 mb-2">No requests found</h3>
          <p className="text-gray-500">No affiliate requests match the current filter.</p>
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {isDetailModalOpen && selectedRequest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setIsDetailModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="crypto-card p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Affiliate Request Details</h2>
                <button
                  onClick={() => setIsDetailModalOpen(false)}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <XCircleIcon className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Personal Info */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400">Full Name</label>
                      <p className="text-white font-medium">{selectedRequest.fullName}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Email</label>
                      <p className="text-white font-medium">{selectedRequest.email}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Phone Number</label>
                      <p className="text-white font-medium">{selectedRequest.phoneNumber}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Status</label>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedRequest.status)}`}>
                        {getStatusIcon(selectedRequest.status)}
                        <span className="ml-1">{selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1)}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Marketing Info */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Marketing Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-400">Promotion Platforms</label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {selectedRequest.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="px-3 py-1 bg-cyan-600/20 text-cyan-400 rounded-full text-sm"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Marketing Experience</label>
                      <p className="text-white font-medium">{selectedRequest.marketingExperience}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Expected Earnings</label>
                      <p className="text-white font-medium">{selectedRequest.expectedEarnings}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-400">Additional Information</label>
                      <p className="text-gray-300 bg-gray-800 p-3 rounded-lg">{selectedRequest.additionalInfo}</p>
                    </div>
                  </div>
                </div>

                {/* Timestamps */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Timeline</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Submitted:</span>
                      <span className="text-white">{selectedRequest.submittedAt.toLocaleString()}</span>
                    </div>
                    {selectedRequest.reviewedAt && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Reviewed:</span>
                        <span className="text-white">{selectedRequest.reviewedAt.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                {selectedRequest.status === 'pending' && (
                  <div className="flex space-x-4 pt-4 border-t border-gray-700">
                    <button
                      onClick={() => {
                        handleApprove(selectedRequest.id);
                        setIsDetailModalOpen(false);
                      }}
                      className="flex-1 bg-green-600 hover:bg-green-500 text-white py-3 px-4 rounded-lg font-medium transition-colors"
                    >
                      Approve Request
                    </button>
                    <button
                      onClick={() => {
                        handleReject(selectedRequest.id);
                        setIsDetailModalOpen(false);
                      }}
                      className="flex-1 bg-red-600 hover:bg-red-500 text-white py-3 px-4 rounded-lg font-medium transition-colors"
                    >
                      Reject Request
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AffiliateRequestsAdmin;