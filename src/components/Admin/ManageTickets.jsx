import React, { useState, useEffect } from 'react';
import Card, { StatsCard } from '../Common/Card';
import Modal from '../Common/Modal';
import Button from '../Common/Button';

const ManageTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [replyMessage, setReplyMessage] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [ticketsPerPage] = useState(10);

  // Mock ticket data
  useEffect(() => {
    const mockTickets = [
      {
        id: 'TKT-001',
        title: 'Payment Issue with Order #ORD-001',
        description: 'I made a payment for my order but it\'s still showing as pending. Can you please check the status?',
        category: 'Payment',
        priority: 'high',
        status: 'open',
        customerName: 'John Doe',
        customerEmail: 'john@example.com',
        customerAvatar: '👨‍💼',
        assignedTo: 'Sarah Admin',
        createdDate: '2024-01-20',
        updatedDate: '2024-01-20',
        responses: [
          {
            id: 1,
            author: 'John Doe',
            message: 'I made a payment for my order but it\'s still showing as pending. Can you please check the status?',
            timestamp: '2024-01-20 10:30 AM',
            isCustomer: true
          }
        ],
        tags: ['payment', 'urgent'],
        orderReference: 'ORD-001'
      },
      {
        id: 'TKT-002',
        title: 'Service Delivery Delay',
        description: 'My logo design service was supposed to be delivered yesterday but I haven\'t received anything yet.',
        category: 'Service',
        priority: 'medium',
        status: 'in_progress',
        customerName: 'Sarah Wilson',
        customerEmail: 'sarah@example.com',
        customerAvatar: '👩‍🎨',
        assignedTo: 'Mike Support',
        createdDate: '2024-01-19',
        updatedDate: '2024-01-20',
        responses: [
          {
            id: 1,
            author: 'Sarah Wilson',
            message: 'My logo design service was supposed to be delivered yesterday but I haven\'t received anything yet.',
            timestamp: '2024-01-19 2:15 PM',
            isCustomer: true
          },
          {
            id: 2,
            author: 'Mike Support',
            message: 'Hi Sarah, I\'ve contacted the design team and they\'re working on finalizing your logo. You should receive it by end of day today.',
            timestamp: '2024-01-20 9:00 AM',
            isCustomer: false
          }
        ],
        tags: ['delivery', 'design'],
        orderReference: 'ORD-002'
      },
      {
        id: 'TKT-003',
        title: 'Account Access Problem',
        description: 'I can\'t log into my account. The password reset email is not arriving.',
        category: 'Account',
        priority: 'medium',
        status: 'resolved',
        customerName: 'Mike Johnson',
        customerEmail: 'mike@example.com',
        customerAvatar: '👨‍💻',
        assignedTo: 'Lisa Admin',
        createdDate: '2024-01-18',
        updatedDate: '2024-01-19',
        responses: [
          {
            id: 1,
            author: 'Mike Johnson',
            message: 'I can\'t log into my account. The password reset email is not arriving.',
            timestamp: '2024-01-18 4:20 PM',
            isCustomer: true
          },
          {
            id: 2,
            author: 'Lisa Admin',
            message: 'Hi Mike, I\'ve manually reset your password and sent you a new temporary password via email. Please check your spam folder as well.',
            timestamp: '2024-01-19 10:15 AM',
            isCustomer: false
          },
          {
            id: 3,
            author: 'Mike Johnson',
            message: 'Perfect! I received the email and was able to log in. Thank you!',
            timestamp: '2024-01-19 11:30 AM',
            isCustomer: true
          }
        ],
        tags: ['login', 'password'],
        orderReference: null
      },
      {
        id: 'TKT-004',
        title: 'Refund Request for Cancelled Order',
        description: 'I cancelled my web development order and would like to request a refund.',
        category: 'Billing',
        priority: 'low',
        status: 'closed',
        customerName: 'Emily Davis',
        customerEmail: 'emily@example.com',
        customerAvatar: '👩‍💼',
        assignedTo: 'David Support',
        createdDate: '2024-01-17',
        updatedDate: '2024-01-18',
        responses: [
          {
            id: 1,
            author: 'Emily Davis',
            message: 'I cancelled my web development order and would like to request a refund.',
            timestamp: '2024-01-17 1:45 PM',
            isCustomer: true
          },
          {
            id: 2,
            author: 'David Support',
            message: 'Hi Emily, I\'ve processed your refund request. The amount will be credited back to your original payment method within 3-5 business days.',
            timestamp: '2024-01-18 9:30 AM',
            isCustomer: false
          }
        ],
        tags: ['refund', 'cancelled'],
        orderReference: 'ORD-004'
      },
      {
        id: 'TKT-005',
        title: 'Question about Affiliate Program',
        description: 'How do I join the affiliate program and what are the commission rates?',
        category: 'General',
        priority: 'low',
        status: 'open',
        customerName: 'David Brown',
        customerEmail: 'david@example.com',
        customerAvatar: '👨‍🔧',
        assignedTo: null,
        createdDate: '2024-01-16',
        updatedDate: '2024-01-16',
        responses: [
          {
            id: 1,
            author: 'David Brown',
            message: 'How do I join the affiliate program and what are the commission rates?',
            timestamp: '2024-01-16 3:00 PM',
            isCustomer: true
          }
        ],
        tags: ['affiliate', 'commission'],
        orderReference: null
      },
      {
        id: 'TKT-006',
        title: 'Technical Issue with Video Upload',
        description: 'I\'m having trouble uploading my video files for the editing service. The upload keeps failing.',
        category: 'Technical',
        priority: 'high',
        status: 'escalated',
        customerName: 'Lisa Anderson',
        customerEmail: 'lisa@example.com',
        customerAvatar: '👩‍🏫',
        assignedTo: 'Tech Team',
        createdDate: '2024-01-15',
        updatedDate: '2024-01-16',
        responses: [
          {
            id: 1,
            author: 'Lisa Anderson',
            message: 'I\'m having trouble uploading my video files for the editing service. The upload keeps failing at around 50%.',
            timestamp: '2024-01-15 11:20 AM',
            isCustomer: true
          },
          {
            id: 2,
            author: 'Tech Support',
            message: 'Hi Lisa, this seems to be a server-side issue. I\'ve escalated this to our technical team for immediate resolution.',
            timestamp: '2024-01-16 8:45 AM',
            isCustomer: false
          }
        ],
        tags: ['upload', 'technical', 'video'],
        orderReference: 'ORD-006'
      }
    ];
    setTickets(mockTickets);
    setFilteredTickets(mockTickets);
  }, []);

  // Filter tickets based on search and filters
  useEffect(() => {
    let filtered = tickets.filter(ticket => {
      const matchesSearch = ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ticket.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ticket.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ticket.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
      const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority;
      const matchesCategory = filterCategory === 'all' || ticket.category === filterCategory;
      
      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    });
    
    setFilteredTickets(filtered);
    setCurrentPage(1);
  }, [searchTerm, filterStatus, filterPriority, filterCategory, tickets]);

  // Calculate statistics
  const stats = {
    totalTickets: tickets.length,
    openTickets: tickets.filter(t => t.status === 'open').length,
    inProgressTickets: tickets.filter(t => t.status === 'in_progress').length,
    resolvedTickets: tickets.filter(t => t.status === 'resolved' || t.status === 'closed').length
  };

  // Pagination
  const indexOfLastTicket = currentPage * ticketsPerPage;
  const indexOfFirstTicket = indexOfLastTicket - ticketsPerPage;
  const currentTickets = filteredTickets.slice(indexOfFirstTicket, indexOfLastTicket);
  const totalPages = Math.ceil(filteredTickets.length / ticketsPerPage);

  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket);
    setShowTicketModal(true);
    setReplyMessage('');
  };

  const handleStatusChange = (ticketId, newStatus) => {
    setTickets(tickets.map(ticket => 
      ticket.id === ticketId ? { 
        ...ticket, 
        status: newStatus,
        updatedDate: new Date().toISOString().split('T')[0]
      } : ticket
    ));
  };

  const handlePriorityChange = (ticketId, newPriority) => {
    setTickets(tickets.map(ticket => 
      ticket.id === ticketId ? { 
        ...ticket, 
        priority: newPriority,
        updatedDate: new Date().toISOString().split('T')[0]
      } : ticket
    ));
  };

  const handleAssignTicket = (ticketId, assignee) => {
    setTickets(tickets.map(ticket => 
      ticket.id === ticketId ? { 
        ...ticket, 
        assignedTo: assignee,
        updatedDate: new Date().toISOString().split('T')[0]
      } : ticket
    ));
  };

  const handleReplySubmit = () => {
    if (!replyMessage.trim() || !selectedTicket) return;

    const newResponse = {
      id: selectedTicket.responses.length + 1,
      author: 'Admin Support',
      message: replyMessage,
      timestamp: new Date().toLocaleString(),
      isCustomer: false
    };

    setTickets(tickets.map(ticket => 
      ticket.id === selectedTicket.id ? {
        ...ticket,
        responses: [...ticket.responses, newResponse],
        updatedDate: new Date().toISOString().split('T')[0],
        status: ticket.status === 'open' ? 'in_progress' : ticket.status
      } : ticket
    ));

    setSelectedTicket({
      ...selectedTicket,
      responses: [...selectedTicket.responses, newResponse]
    });

    setReplyMessage('');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'text-red-600 bg-red-100';
      case 'in_progress': return 'text-yellow-600 bg-yellow-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'closed': return 'text-gray-600 bg-gray-100';
      case 'escalated': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const supportTeam = ['Sarah Admin', 'Mike Support', 'Lisa Admin', 'David Support', 'Tech Team'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Support Tickets</h1>
          <p className="text-gray-600 mt-1">Handle customer support requests and inquiries</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            Export Tickets
          </Button>
          <Button variant="primary">
            Create Ticket
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Tickets"
          value={stats.totalTickets}
          icon="🎫"
          color="blue"
        />
        <StatsCard
          title="Open Tickets"
          value={stats.openTickets}
          icon="🔴"
          color="red"
        />
        <StatsCard
          title="In Progress"
          value={stats.inProgressTickets}
          icon="⏳"
          color="yellow"
        />
        <StatsCard
          title="Resolved"
          value={stats.resolvedTickets}
          icon="✅"
          color="green"
        />
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Tickets
            </label>
            <input
              type="text"
              placeholder="Search by ID, title, customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
              <option value="escalated">Escalated</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority
            </label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="Payment">Payment</option>
              <option value="Service">Service</option>
              <option value="Account">Account</option>
              <option value="Billing">Billing</option>
              <option value="General">General</option>
              <option value="Technical">Technical</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => {
                setSearchTerm('');
                setFilterStatus('all');
                setFilterPriority('all');
                setFilterCategory('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Tickets Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ticket Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category & Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status & Assignment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentTickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{ticket.id}</div>
                      <div className="text-sm font-medium text-gray-700 mt-1">{ticket.title}</div>
                      <div className="text-sm text-gray-500 mt-1 line-clamp-2">{ticket.description}</div>
                      <div className="text-xs text-gray-400 mt-2">
                        Created: {ticket.createdDate} | Updated: {ticket.updatedDate}
                      </div>
                      {ticket.orderReference && (
                        <div className="text-xs text-blue-600 mt-1">Order: {ticket.orderReference}</div>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">{ticket.customerAvatar}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{ticket.customerName}</div>
                        <div className="text-sm text-gray-500">{ticket.customerEmail}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-2">
                      <div className="text-sm font-medium text-gray-900">{ticket.category}</div>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(ticket.priority)}`}>
                        {ticket.priority} priority
                      </span>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {ticket.tags.map((tag, index) => (
                          <span key={index} className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ticket.status)}`}>
                        {ticket.status.replace('_', ' ')}
                      </span>
                      <div className="text-sm text-gray-500">
                        {ticket.assignedTo ? `Assigned to: ${ticket.assignedTo}` : 'Unassigned'}
                      </div>
                      <div className="text-xs text-gray-400">
                        {ticket.responses.length} response{ticket.responses.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex flex-col space-y-2">
                      <button
                        onClick={() => handleViewTicket(ticket)}
                        className="text-blue-600 hover:text-blue-900 text-left"
                      >
                        View & Reply
                      </button>
                      
                      <select
                        value={ticket.status}
                        onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1"
                      >
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                        <option value="escalated">Escalated</option>
                      </select>
                      
                      <select
                        value={ticket.priority}
                        onChange={(e) => handlePriorityChange(ticket.id, e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1"
                      >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                      </select>
                      
                      <select
                        value={ticket.assignedTo || ''}
                        onChange={(e) => handleAssignTicket(ticket.id, e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1"
                      >
                        <option value="">Unassigned</option>
                        {supportTeam.map((member) => (
                          <option key={member} value={member}>{member}</option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200">
            <div className="text-sm text-gray-700">
              Showing {indexOfFirstTicket + 1} to {Math.min(indexOfLastTicket, filteredTickets.length)} of {filteredTickets.length} results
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
        )}
      </Card>

      {/* Ticket Details Modal */}
      <Modal
        isOpen={showTicketModal}
        onClose={() => setShowTicketModal(false)}
        title={selectedTicket ? `Ticket Details - ${selectedTicket.id}` : 'Ticket Details'}
        size="large"
      >
        {selectedTicket && (
          <div className="space-y-6">
            {/* Ticket Header */}
            <div className="border-b border-gray-200 pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{selectedTicket.title}</h3>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedTicket.status)}`}>
                      {selectedTicket.status.replace('_', ' ')}
                    </span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(selectedTicket.priority)}`}>
                      {selectedTicket.priority} priority
                    </span>
                    <span className="text-sm text-gray-500">{selectedTicket.category}</span>
                  </div>
                </div>
                <div className="text-right text-sm text-gray-500">
                  <div>Created: {selectedTicket.createdDate}</div>
                  <div>Updated: {selectedTicket.updatedDate}</div>
                  {selectedTicket.assignedTo && (
                    <div>Assigned to: {selectedTicket.assignedTo}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl">{selectedTicket.customerAvatar}</div>
              <div>
                <div className="font-medium text-gray-900">{selectedTicket.customerName}</div>
                <div className="text-sm text-gray-500">{selectedTicket.customerEmail}</div>
                {selectedTicket.orderReference && (
                  <div className="text-sm text-blue-600">Related Order: {selectedTicket.orderReference}</div>
                )}
              </div>
            </div>

            {/* Conversation */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <h4 className="font-semibold text-gray-900">Conversation</h4>
              {selectedTicket.responses.map((response) => (
                <div key={response.id} className={`flex ${response.isCustomer ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    response.isCustomer 
                      ? 'bg-gray-100 text-gray-900' 
                      : 'bg-blue-500 text-white'
                  }`}>
                    <div className="text-sm font-medium mb-1">{response.author}</div>
                    <div className="text-sm">{response.message}</div>
                    <div className={`text-xs mt-1 ${response.isCustomer ? 'text-gray-500' : 'text-blue-100'}`}>
                      {response.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply Section */}
            <div className="border-t border-gray-200 pt-4">
              <h4 className="font-semibold text-gray-900 mb-3">Reply to Customer</h4>
              <div className="space-y-3">
                <textarea
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type your reply here..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <Button
                      variant="secondary"
                      size="small"
                      onClick={() => setReplyMessage('Thank you for contacting us. We are looking into your issue and will get back to you shortly.')}
                    >
                      Quick Reply: Investigating
                    </Button>
                    <Button
                      variant="secondary"
                      size="small"
                      onClick={() => setReplyMessage('Your issue has been resolved. Please let us know if you need any further assistance.')}
                    >
                      Quick Reply: Resolved
                    </Button>
                  </div>
                  <Button
                    variant="primary"
                    onClick={handleReplySubmit}
                    disabled={!replyMessage.trim()}
                  >
                    Send Reply
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ManageTickets;