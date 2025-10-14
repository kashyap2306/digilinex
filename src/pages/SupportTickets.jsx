import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import Button from '../components/Common/Button';
import Card from '../components/Common/Card';
import { 
  TicketIcon, 
  PlusIcon, 
  DocumentTextIcon, 
  ExclamationCircleIcon, 
  ClockIcon, 
  CheckCircleIcon, 
  MagnifyingGlassIcon, 
  XMarkIcon 
} from '@heroicons/react/24/outline';
import { createSupportTicket, getUserSupportTickets, updateSupportTicket } from '../firebase/firestore';
import { getStatusConfig, getPriorityConfig, getStatCardConfig, getTicketStatusOptions } from '../utils/statusUtils';

const SupportTickets = () => {
  const { user } = useAuth();
  const { theme } = useApp();
  
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [newTicket, setNewTicket] = useState({
    subject: '',
    category: '',
    priority: 'medium',
    description: ''
  });
  const [replyMessage, setReplyMessage] = useState('');
  const [attachments, setAttachments] = useState([]);

  const statusOptions = getTicketStatusOptions();

  // Mock data - Replace with Firebase data
  useEffect(() => {
    const loadTickets = async () => {
      setLoading(true);
      
      // Simulate API call to Firebase
      setTimeout(() => {
        const mockTickets = [
          {
            id: 'TKT-001',
            subject: 'Payment Processing Issue',
            category: 'billing',
            priority: 'high',
            status: 'open',
            description: 'I am experiencing issues with payment processing for my recent order. The payment was deducted from my account but the order status shows as pending.',
            createdAt: '2024-01-20T10:30:00Z',
            updatedAt: '2024-01-20T14:45:00Z',
            assignedTo: 'Sarah Johnson',
            userId: 'user123',
            userName: 'John Doe',
            userEmail: 'john.doe@example.com',
            messages: [
              {
                id: 'msg1',
                sender: 'user',
                senderName: 'John Doe',
                message: 'I am experiencing issues with payment processing for my recent order. The payment was deducted from my account but the order status shows as pending.',
                timestamp: '2024-01-20T10:30:00Z',
                attachments: []
              },
              {
                id: 'msg2',
                sender: 'support',
                senderName: 'Sarah Johnson',
                message: 'Thank you for contacting us. I can see the payment issue you mentioned. Let me investigate this for you and get back to you within 24 hours.',
                timestamp: '2024-01-20T11:15:00Z',
                attachments: []
              },
              {
                id: 'msg3',
                sender: 'support',
                senderName: 'Sarah Johnson',
                message: 'Good news! I have resolved the payment processing issue. Your order has been confirmed and you should receive a confirmation email shortly. The issue was caused by a temporary gateway delay.',
                timestamp: '2024-01-20T14:45:00Z',
                attachments: []
              }
            ]
          },
          {
            id: 'TKT-002',
            subject: 'Account Verification Problem',
            category: 'account',
            priority: 'medium',
            status: 'in_progress',
            description: 'I have been trying to verify my account for the past 3 days but the verification email is not arriving in my inbox.',
            createdAt: '2024-01-19T09:20:00Z',
            updatedAt: '2024-01-19T16:30:00Z',
            assignedTo: 'Mike Chen',
            userId: 'user123',
            userName: 'John Doe',
            userEmail: 'john.doe@example.com',
            messages: [
              {
                id: 'msg4',
                sender: 'user',
                senderName: 'John Doe',
                message: 'I have been trying to verify my account for the past 3 days but the verification email is not arriving in my inbox. I have checked my spam folder as well.',
                timestamp: '2024-01-19T09:20:00Z',
                attachments: []
              },
              {
                id: 'msg5',
                sender: 'support',
                senderName: 'Mike Chen',
                message: 'I apologize for the inconvenience. Let me resend the verification email to your registered email address. Please check your inbox in the next few minutes.',
                timestamp: '2024-01-19T16:30:00Z',
                attachments: []
              }
            ]
          },
          {
            id: 'TKT-003',
            subject: 'Feature Request: Dark Mode',
            category: 'feature_request',
            priority: 'low',
            status: 'closed',
            description: 'It would be great to have a dark mode option for the dashboard. This would be helpful for users who work late hours.',
            createdAt: '2024-01-18T14:15:00Z',
            updatedAt: '2024-01-18T17:20:00Z',
            assignedTo: 'Alex Rodriguez',
            userId: 'user123',
            userName: 'John Doe',
            userEmail: 'john.doe@example.com',
            messages: [
              {
                id: 'msg6',
                sender: 'user',
                senderName: 'John Doe',
                message: 'It would be great to have a dark mode option for the dashboard. This would be helpful for users who work late hours.',
                timestamp: '2024-01-18T14:15:00Z',
                attachments: []
              },
              {
                id: 'msg7',
                sender: 'support',
                senderName: 'Alex Rodriguez',
                message: 'Thank you for the suggestion! Dark mode is actually already available in our latest update. You can find the theme toggle in your profile settings.',
                timestamp: '2024-01-18T17:20:00Z',
                attachments: []
              }
            ]
          },
          {
            id: 'TKT-004',
            subject: 'Service Delivery Delay',
            category: 'service',
            priority: 'high',
            status: 'open',
            description: 'My logo design service was supposed to be delivered 2 days ago but I have not received any updates from the designer.',
            createdAt: '2024-01-17T11:45:00Z',
            updatedAt: '2024-01-17T11:45:00Z',
            assignedTo: 'Emma Wilson',
            userId: 'user123',
            userName: 'John Doe',
            userEmail: 'john.doe@example.com',
            messages: [
              {
                id: 'msg8',
                sender: 'user',
                senderName: 'John Doe',
                message: 'My logo design service was supposed to be delivered 2 days ago but I have not received any updates from the designer. Order ID: ORD-2024-001',
                timestamp: '2024-01-17T11:45:00Z',
                attachments: []
              }
            ]
          },
          {
            id: 'TKT-005',
            subject: 'Refund Request',
            category: 'billing',
            priority: 'medium',
            status: 'pending',
            description: 'I would like to request a refund for the digital marketing course I purchased as it did not meet my expectations.',
            createdAt: '2024-01-16T13:30:00Z',
            updatedAt: '2024-01-16T15:45:00Z',
            assignedTo: 'David Kim',
            userId: 'user123',
            userName: 'John Doe',
            userEmail: 'john.doe@example.com',
            messages: [
              {
                id: 'msg9',
                sender: 'user',
                senderName: 'John Doe',
                message: 'I would like to request a refund for the digital marketing course I purchased as it did not meet my expectations. The content was outdated and not as described.',
                timestamp: '2024-01-16T13:30:00Z',
                attachments: []
              },
              {
                id: 'msg10',
                sender: 'support',
                senderName: 'David Kim',
                message: 'I understand your concern. Let me review your purchase and our refund policy. I will get back to you within 48 hours with a resolution.',
                timestamp: '2024-01-16T15:45:00Z',
                attachments: []
              }
            ]
          }
        ];
        
        setTickets(mockTickets);
        setLoading(false);
      }, 1000);
    };

    loadTickets();
  }, []);

  const categories = [
    { value: 'billing', label: 'Billing & Payments', icon: '💳' },
    { value: 'account', label: 'Account Issues', icon: '👤' },
    { value: 'service', label: 'Service Support', icon: '🛠️' },
    { value: 'technical', label: 'Technical Issues', icon: '⚙️' },
    { value: 'feature_request', label: 'Feature Request', icon: '💡' },
    { value: 'other', label: 'Other', icon: '❓' }
  ];

  // Remove hardcoded priority and status configurations - using utility functions now
  const sortOptions = [
    { id: 'date_desc', label: 'Newest First' },
    { id: 'date_asc', label: 'Oldest First' },
    { id: 'priority_high', label: 'High Priority First' },
    { id: 'priority_low', label: 'Low Priority First' },
    { id: 'status', label: 'Status' }
  ];

  const filteredTickets = tickets.filter(ticket => {
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority;
    const matchesSearch = searchQuery === '' || 
      ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesPriority && matchesSearch;
  });

  // Get priority and status options from utility functions
  const priorityOptions = getPriorityConfig();


  const sortedTickets = [...filteredTickets].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'status':
        return a.status.localeCompare(b.status);
      default:
        return 0;
    }
  });

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    
    if (!newTicket.subject || !newTicket.category || !newTicket.description) return;
    
    setLoading(true);
    
    // Simulate ticket creation - Replace with Firebase logic
    setTimeout(() => {
      const ticket = {
        id: `TKT-${String(tickets.length + 1).padStart(3, '0')}`,
        subject: newTicket.subject,
        category: newTicket.category,
        priority: newTicket.priority,
        status: 'open',
        description: newTicket.description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        assignedTo: 'Support Team',
        userId: 'user123',
        userName: 'John Doe',
        userEmail: 'john.doe@example.com',
        messages: [
          {
            id: `msg${Date.now()}`,
            sender: 'user',
            senderName: 'John Doe',
            message: newTicket.description,
            timestamp: new Date().toISOString(),
            attachments: attachments
          }
        ]
      };
      
      setTickets([ticket, ...tickets]);
      setNewTicket({ subject: '', category: '', priority: 'medium', description: '' });
      setAttachments([]);
      setShowCreateModal(false);
      setLoading(false);
      console.log('Ticket created:', ticket);
    }, 1000);
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    
    if (!replyMessage.trim()) return;
    
    setLoading(true);
    
    // Simulate sending reply - Replace with Firebase logic
    setTimeout(() => {
      const newMessage = {
        id: `msg${Date.now()}`,
        sender: 'user',
        senderName: 'John Doe',
        message: replyMessage,
        timestamp: new Date().toISOString(),
        attachments: []
      };
      
      const updatedTicket = {
        ...selectedTicket,
        messages: [...selectedTicket.messages, newMessage],
        updatedAt: new Date().toISOString()
      };
      
      setTickets(tickets.map(ticket => 
        ticket.id === selectedTicket.id ? updatedTicket : ticket
      ));
      
      setSelectedTicket(updatedTicket);
      setReplyMessage('');
      setLoading(false);
      console.log('Reply sent:', newMessage);
    }, 1000);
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

  const getPriorityColor = (priority) => {
    return getPriorityConfig(priority)?.color || '';
  };

  const getStatusColor = (status) => {
    return getStatusConfig(status)?.color || '';
  };

  const getCategoryIcon = (category) => {
    return categories.find(c => c.value === category)?.icon || '❓';
  };

  const getTicketStats = () => {
    const stats = {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'open').length,
      inProgress: tickets.filter(t => t.status === 'in_progress').length,
      closed: tickets.filter(t => t.status === 'closed').length
    };
    return stats;
  };

  const stats = getTicketStats();

  // Stats configuration using utility functions
  const statsCards = [
    {
      title: 'Total Tickets',
      value: stats.total,
      ...getStatCardConfig('total')
    },
    {
      title: 'Open',
      value: stats.open,
      ...getStatCardConfig('pending')
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      ...getStatCardConfig('pending')
    },
    {
      title: 'Closed',
      value: stats.closed,
      ...getStatCardConfig('completed')
    }
  ];

  // Helper functions
  const getStatusInfo = (status) => {
    const statusMap = {
      'open': { 
        color: 'from-blue-500 to-blue-600', 
        label: 'Open',
        icon: ExclamationCircleIcon,
        bgGlow: 'bg-blue-500/5',
        glowColor: 'shadow-blue-500/25'
      },
      'in_progress': { 
        color: 'from-yellow-500 to-orange-500', 
        label: 'In Progress',
        icon: ClockIcon,
        bgGlow: 'bg-yellow-500/5',
        glowColor: 'shadow-yellow-500/25'
      },
      'pending': { 
        color: 'from-orange-500 to-red-500', 
        label: 'Pending',
        icon: ClockIcon,
        bgGlow: 'bg-orange-500/5',
        glowColor: 'shadow-orange-500/25'
      },
      'closed': { 
        color: 'from-green-500 to-emerald-500', 
        label: 'Closed',
        icon: CheckCircleIcon,
        bgGlow: 'bg-green-500/5',
        glowColor: 'shadow-green-500/25'
      }
    };
    return statusMap[status] || statusMap['open'];
  };

  const getPriorityInfo = (priority) => {
    const priorityMap = {
      'low': { 
        color: 'from-green-500 to-emerald-500', 
        label: 'Low',
        glowColor: 'shadow-green-500/25'
      },
      'medium': { 
        color: 'from-yellow-500 to-orange-500', 
        label: 'Medium',
        glowColor: 'shadow-yellow-500/25'
      },
      'high': { 
        color: 'from-red-500 to-pink-500', 
        label: 'High',
        glowColor: 'shadow-red-500/25'
      }
    };
    return priorityMap[priority] || priorityMap['medium'];
  };

  const getCategoryInfo = (category) => {
    const categoryMap = {
      'billing': { 
        icon: '💳', 
        label: 'Billing & Payments',
        color: 'from-blue-500 to-purple-500'
      },
      'account': { 
        icon: '👤', 
        label: 'Account Issues',
        color: 'from-green-500 to-teal-500'
      },
      'service': { 
        icon: '🛠️', 
        label: 'Service Support',
        color: 'from-orange-500 to-red-500'
      },
      'technical': { 
        icon: '⚙️', 
        label: 'Technical Issues',
        color: 'from-gray-500 to-gray-600'
      },
      'feature_request': { 
        icon: '💡', 
        label: 'Feature Request',
        color: 'from-yellow-500 to-amber-500'
      },
      'other': { 
        icon: '❓', 
        label: 'Other',
        color: 'from-purple-500 to-pink-500'
      }
    };
    return categoryMap[category] || categoryMap['other'];
  };

  if (loading && tickets.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-300">Loading support tickets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25">
              <TicketIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            Support Tickets
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
            Manage your support requests and get help from our team
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            <PlusIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            Create New Ticket
          </motion.button>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {statsCards.map((stat, index) => (
             <motion.div
               key={stat.title}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: index * 0.1 }}
               className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-700/50 shadow-xl text-center relative overflow-hidden"
             >
               <div className={`absolute inset-0 ${stat.bg}`}></div>
               <div className="relative">
                 <div className={`w-10 h-10 sm:w-12 sm:h-12 ${stat.iconBg} rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg ${stat.glowColor}`}>
                   <span className="text-xl">{stat.icon}</span>
                 </div>
                 <p className={`text-2xl sm:text-3xl font-bold mb-1 sm:mb-2 ${stat.textColor}`}>{stat.value}</p>
                 <p className="text-sm sm:text-base text-gray-300">{stat.title}</p>
               </div>
             </motion.div>
           ))}
        </div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-700/50 shadow-xl mb-6 sm:mb-8"
        >
          <div className="flex flex-col space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
              />
              <MagnifyingGlassIcon className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
              >
                <option value="all">All Status</option>
                {statusOptions.map(status => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
              
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
              >
                <option value="all">All Priority</option>
                {priorityOptions.map(priority => (
                  <option key={priority.value} value={priority.value}>{priority.label}</option>
                ))}
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base sm:col-span-2 lg:col-span-1"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="priority">Priority</option>
                <option value="status">Status</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Tickets List */}
        <div className="space-y-4 sm:space-y-6">
          {sortedTickets.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-8 sm:p-12 border border-gray-700/50 shadow-xl text-center"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <TicketIcon className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                No tickets found
              </h3>
              <p className="text-gray-300 mb-6 sm:mb-8 max-w-md mx-auto text-sm sm:text-base">
                {searchQuery || filterStatus !== 'all' || filterPriority !== 'all'
                  ? 'Try adjusting your filters or search query'
                  : 'You haven\'t created any support tickets yet'
                }
              </p>
              {!searchQuery && filterStatus === 'all' && filterPriority === 'all' && (
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowCreateModal(true)}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 text-sm sm:text-base"
                >
                  Create Your First Ticket
                </motion.button>
              )}
            </motion.div>
          ) : (
            sortedTickets.map((ticket, index) => {
              const statusInfo = getStatusInfo(ticket.status);
              const priorityInfo = getPriorityInfo(ticket.priority);
              const categoryInfo = getCategoryInfo(ticket.category);
              
              return (
                <motion.div
                  key={ticket.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer relative overflow-hidden"
                  onClick={() => {
                    setSelectedTicket(ticket);
                    setShowTicketModal(true);
                  }}
                >
                  <div className={`absolute inset-0 ${statusInfo.bgGlow}`}></div>
                  <div className="relative">
                    <div className="flex items-start justify-between mb-3 sm:mb-4">
                      <div className="flex items-start space-x-3 sm:space-x-4 flex-1">
                        <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${categoryInfo.color} rounded-xl flex items-center justify-center text-xl sm:text-2xl shadow-lg`}>
                          {categoryInfo.icon}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 sm:space-x-3 mb-2">
                            <h3 className="text-lg sm:text-xl font-bold text-white truncate">
                              {ticket.subject}
                            </h3>
                            <span className="text-xs sm:text-sm text-gray-400 bg-gray-800/50 px-2 py-1 rounded-lg">
                              #{ticket.id}
                            </span>
                          </div>
                          
                          <p className="text-sm sm:text-base text-gray-300 mb-3 sm:mb-4 line-clamp-2 leading-relaxed">
                            {ticket.description}
                          </p>
                          
                          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-xs sm:text-sm text-gray-400">
                            <span>Created {formatDate(ticket.createdAt)}</span>
                            <span className="hidden sm:inline">•</span>
                            <span>Updated {formatDate(ticket.updatedAt)}</span>
                            <span className="hidden sm:inline">•</span>
                            <span>{ticket.messages.length} message{ticket.messages.length !== 1 ? 's' : ''}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end space-y-2 sm:space-y-3 ml-2 sm:ml-4">
                        <div className="flex items-center space-x-2">
                          <span className={`inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r ${getPriorityConfig(ticket.priority)?.color || priorityInfo.color} text-white shadow-lg ${priorityInfo.glowColor}`}>
                            {getPriorityConfig(ticket.priority)?.label || priorityInfo.label}
                          </span>
                        </div>
                        
                        <div className={`inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r ${getStatusConfig(ticket.status)?.color || statusInfo.color} text-white shadow-lg ${statusInfo.glowColor}`}>
                          <statusInfo.icon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                          {getStatusConfig(ticket.status)?.label || statusInfo.label}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Create Ticket Modal */}
        <AnimatePresence>
          {showCreateModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={() => setShowCreateModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-xl rounded-2xl p-4 sm:p-6 lg:p-8 border border-gray-700/50 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Create New Ticket</h2>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>
                
                <form onSubmit={handleCreateTicket} className="space-y-4 sm:space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                    <input
                      type="text"
                      value={newTicket.subject}
                      onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                      placeholder="Brief description of your issue"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                      <select
                        value={newTicket.category}
                        onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map(category => (
                          <option key={category.value} value={category.value}>
                            {category.icon} {category.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Priority</label>
                      <select
                        value={newTicket.priority}
                        onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      >
                        {priorityOptions.map(priority => (
                          <option key={priority.value} value={priority.value}>
                            {priority.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                    <textarea
                      value={newTicket.description}
                      onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Provide detailed information about your issue..."
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Attachments (Optional)</label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                      <div className="text-4xl mb-2">📎</div>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">
                        Drag and drop files here, or click to browse
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-500">
                        Max file size: 10MB. Supported formats: PDF, DOC, DOCX, PNG, JPG, GIF
                      </p>
                      <input
                        type="file"
                        multiple
                        className="hidden"
                        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.gif"
                        onChange={(e) => setAttachments(Array.from(e.target.files))}
                      />
                    </div>
                    {attachments.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {attachments.map((file, index) => (
                          <div key={index} className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                            <span>{file.name}</span>
                            <Button
                              type="button"
                              onClick={() => setAttachments(attachments.filter((_, i) => i !== index))}
                              className="text-red-600 hover:text-red-700"
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-end space-x-4">
                    <Button
                      type="button"
                      onClick={() => setShowCreateModal(false)}
                      className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}
                      whileTap={{ scale: 0.95 }}
                      disabled={loading}
                      className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg disabled:opacity-50"
                    >
                      {loading ? 'Creating...' : 'Create Ticket'}
                    </Button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ticket Details Modal */}
        <AnimatePresence>
          {showTicketModal && selectedTicket && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
              onClick={() => setShowTicketModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedTicket.subject}
                      </h2>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          #{selectedTicket.id}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityConfig(selectedTicket.priority)?.color || getPriorityColor(selectedTicket.priority)}`}>
                          {getPriorityConfig(selectedTicket.priority)?.label || selectedTicket.priority.charAt(0).toUpperCase() + selectedTicket.priority.slice(1)}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusConfig(selectedTicket.status)?.color || getStatusColor(selectedTicket.status)}`}>
                          {getStatusConfig(selectedTicket.status)?.label || (selectedTicket.status === 'in_progress' ? 'In Progress' : selectedTicket.status.charAt(0).toUpperCase() + selectedTicket.status.slice(1))}
                        </span>
                      </div>
                    </div>
                    <Button
                      onClick={() => setShowTicketModal(false)}
                      className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </Button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="space-y-6">
                    {selectedTicket.messages.map((message, index) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-3xl ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-medium ${
                              message.sender === 'user' 
                                ? 'bg-blue-600' 
                                : 'bg-green-600'
                            }`}>
                              {message.sender === 'user' ? '👤' : '🎧'}
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {message.senderName}
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {formatDate(message.timestamp)}
                            </span>
                          </div>
                          <div className={`p-4 rounded-lg ${
                            message.sender === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                          }`}>
                            <p className="whitespace-pre-wrap">{message.message}</p>
                            {message.attachments && message.attachments.length > 0 && (
                              <div className="mt-3 space-y-2">
                                {message.attachments.map((attachment, idx) => (
                                  <div key={idx} className="flex items-center space-x-2 text-sm">
                                    <span>📎</span>
                                    <span>{attachment.name}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Reply Form */}
                {selectedTicket.status !== 'closed' && (
                  <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                    <form onSubmit={handleSendReply} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Your Reply
                        </label>
                        <textarea
                          rows={4}
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Type your reply here..."
                          required
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Button
                            type="button"
                            className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                          >
                            📎 Attach File
                          </Button>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <Button
                            type="button"
                            onClick={() => setReplyMessage('')}
                            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                          >
                            Clear
                          </Button>
                          <Button
                            type="submit"
                            disabled={loading || !replyMessage.trim()}
                            className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg disabled:opacity-50"
                          >
                            {loading ? 'Sending...' : 'Send Reply'}
                          </Button>
                        </div>
                      </div>
                    </form>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SupportTickets;