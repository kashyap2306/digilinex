import React, { useState } from 'react';

const Support = () => {
  const [activeTab, setActiveTab] = useState('tickets');
  const [showNewTicketForm, setShowNewTicketForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [newTicket, setNewTicket] = useState({
    subject: '',
    category: 'general',
    priority: 'medium',
    description: ''
  });

  // Mock tickets data - will be replaced with Firebase data
  const tickets = [
    {
      id: 'TKT-001',
      subject: 'Payment not processed',
      category: 'billing',
      priority: 'high',
      status: 'open',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T14:20:00Z',
      description: 'My payment for the web development service was not processed correctly.',
      responses: [
        {
          id: 1,
          author: 'Support Team',
          message: 'Thank you for contacting us. We are investigating your payment issue.',
          timestamp: '2024-01-15T11:00:00Z',
          isAdmin: true
        },
        {
          id: 2,
          author: 'You',
          message: 'I have the transaction ID: TXN123456789',
          timestamp: '2024-01-15T14:20:00Z',
          isAdmin: false
        }
      ]
    },
    {
      id: 'TKT-002',
      subject: 'Commission calculation error',
      category: 'commission',
      priority: 'medium',
      status: 'in_progress',
      createdAt: '2024-01-14T09:15:00Z',
      updatedAt: '2024-01-14T16:45:00Z',
      description: 'The commission for my referral seems to be calculated incorrectly.',
      responses: [
        {
          id: 1,
          author: 'Support Team',
          message: 'We are reviewing your commission calculation. Please allow 24-48 hours for resolution.',
          timestamp: '2024-01-14T16:45:00Z',
          isAdmin: true
        }
      ]
    },
    {
      id: 'TKT-003',
      subject: 'Account verification',
      category: 'account',
      priority: 'low',
      status: 'resolved',
      createdAt: '2024-01-13T14:20:00Z',
      updatedAt: '2024-01-13T15:30:00Z',
      description: 'Need help with account verification process.',
      responses: [
        {
          id: 1,
          author: 'Support Team',
          message: 'Your account has been successfully verified. You can now access all features.',
          timestamp: '2024-01-13T15:30:00Z',
          isAdmin: true
        }
      ]
    }
  ];

  const categories = [
    { id: 'general', name: 'General Inquiry' },
    { id: 'billing', name: 'Billing & Payments' },
    { id: 'commission', name: 'Commission Issues' },
    { id: 'account', name: 'Account Management' },
    { id: 'technical', name: 'Technical Support' },
    { id: 'services', name: 'Services & Products' }
  ];

  const priorities = [
    { id: 'low', name: 'Low', color: 'bg-green-100 text-green-800' },
    { id: 'medium', name: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'high', name: 'High', color: 'bg-red-100 text-red-800' }
  ];

  const statuses = [
    { id: 'open', name: 'Open', color: 'bg-blue-100 text-blue-800' },
    { id: 'in_progress', name: 'In Progress', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'resolved', name: 'Resolved', color: 'bg-green-100 text-green-800' },
    { id: 'closed', name: 'Closed', color: 'bg-gray-100 text-gray-800' }
  ];

  const faqItems = [
    {
      id: 1,
      question: 'How do I earn commissions?',
      answer: 'You earn commissions by referring new customers to our services. When someone uses your referral link and makes a purchase, you receive a percentage of the sale based on your current level.',
      category: 'commission'
    },
    {
      id: 2,
      question: 'What are the different user levels?',
      answer: 'We have 5 levels: Beginner, Bronze, Silver, Gold, Platinum, and Diamond. Each level offers different commission rates and benefits. You advance levels based on your total earnings and referrals.',
      category: 'account'
    },
    {
      id: 3,
      question: 'How long does it take to process withdrawals?',
      answer: 'Withdrawal processing times vary by method: Bank transfers take 3-5 business days, PayPal takes 1-2 business days, and cryptocurrency transfers take up to 24 hours.',
      category: 'billing'
    },
    {
      id: 4,
      question: 'Can I change my referral code?',
      answer: 'Your referral code is automatically generated and cannot be changed. However, you can create custom referral links for different campaigns in your dashboard.',
      category: 'account'
    },
    {
      id: 5,
      question: 'What services can I promote?',
      answer: 'You can promote all services available on our platform including web development, digital marketing, SEO services, and digital products. Each service has different commission rates.',
      category: 'services'
    }
  ];

  const handleCreateTicket = () => {
    if (!newTicket.subject || !newTicket.description) {
      alert('Please fill in all required fields');
      return;
    }

    // Create ticket logic will be implemented here
    console.log('Creating ticket:', newTicket);
    alert('Ticket created successfully!');
    setShowNewTicketForm(false);
    setNewTicket({
      subject: '',
      category: 'general',
      priority: 'medium',
      description: ''
    });
  };

  const getStatusColor = (status) => {
    const statusObj = statuses.find(s => s.id === status);
    return statusObj ? statusObj.color : 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const priorityObj = priorities.find(p => p.id === priority);
    return priorityObj ? priorityObj.color : 'bg-gray-100 text-gray-800';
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

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Support Center</h1>
          <button
            onClick={() => setShowNewTicketForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Create New Ticket
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'tickets', name: 'My Tickets' },
                { id: 'faq', name: 'FAQ' },
                { id: 'contact', name: 'Contact Info' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* New Ticket Modal */}
        {showNewTicketForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Create New Ticket</h2>
                <button
                  onClick={() => setShowNewTicketForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={newTicket.subject}
                    onChange={(e) => setNewTicket({...newTicket, subject: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Brief description of your issue"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={newTicket.category}
                      onChange={(e) => setNewTicket({...newTicket, category: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <select
                      value={newTicket.priority}
                      onChange={(e) => setNewTicket({...newTicket, priority: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                      {priorities.map((priority) => (
                        <option key={priority.id} value={priority.id}>
                          {priority.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={newTicket.description}
                    onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Please provide detailed information about your issue..."
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => setShowNewTicketForm(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateTicket}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
                  >
                    Create Ticket
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tickets Tab */}
        {activeTab === 'tickets' && (
          <div className="space-y-6">
            {/* Ticket Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <span className="text-2xl">🎫</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Tickets</p>
                    <p className="text-2xl font-bold text-blue-600">{tickets.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <span className="text-2xl">⏳</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Open</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {tickets.filter(t => t.status === 'open' || t.status === 'in_progress').length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <span className="text-2xl">✅</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Resolved</p>
                    <p className="text-2xl font-bold text-green-600">
                      {tickets.filter(t => t.status === 'resolved').length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <span className="text-2xl">🔥</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">High Priority</p>
                    <p className="text-2xl font-bold text-red-600">
                      {tickets.filter(t => t.priority === 'high').length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tickets List */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Your Support Tickets</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="p-6 hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelectedTicket(ticket)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h3 className="text-lg font-semibold text-gray-900">{ticket.subject}</h3>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ticket.status)}`}>
                            {statuses.find(s => s.id === ticket.status)?.name}
                          </span>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(ticket.priority)}`}>
                            {priorities.find(p => p.id === ticket.priority)?.name}
                          </span>
                        </div>
                        <p className="text-gray-600 mt-1">{ticket.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <span>Ticket ID: {ticket.id}</span>
                          <span>Created: {formatDate(ticket.createdAt)}</span>
                          <span>Updated: {formatDate(ticket.updatedAt)}</span>
                          <span>{ticket.responses.length} responses</span>
                        </div>
                      </div>
                      <div className="text-gray-400">
                        →
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {faqItems.map((item) => (
                  <div key={item.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.question}</h3>
                    <p className="text-gray-600">{item.answer}</p>
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 mt-2">
                      {categories.find(c => c.id === item.category)?.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Contact Info Tab */}
        {activeTab === 'contact' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="text-2xl mr-3">📧</div>
                  <div>
                    <div className="font-semibold text-gray-900">Email Support</div>
                    <div className="text-gray-600">support@digilinex.com</div>
                    <div className="text-sm text-gray-500">Response time: 24-48 hours</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="text-2xl mr-3">💬</div>
                  <div>
                    <div className="font-semibold text-gray-900">Live Chat</div>
                    <div className="text-gray-600">Available 9 AM - 6 PM EST</div>
                    <div className="text-sm text-gray-500">Monday - Friday</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="text-2xl mr-3">📞</div>
                  <div>
                    <div className="font-semibold text-gray-900">Phone Support</div>
                    <div className="text-gray-600">+1 (555) 123-4567</div>
                    <div className="text-sm text-gray-500">For urgent issues only</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Support Hours</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-semibold">9:00 AM - 6:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-semibold">10:00 AM - 4:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">💡 Quick Tips</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Check our FAQ section first</li>
                  <li>• Include relevant details in your ticket</li>
                  <li>• Use high priority only for urgent issues</li>
                  <li>• Response times may be longer on weekends</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Ticket Detail Modal */}
        {selectedTicket && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedTicket.subject}</h2>
                  <div className="flex items-center space-x-3 mt-2">
                    <span className="text-sm text-gray-500">Ticket ID: {selectedTicket.id}</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedTicket.status)}`}>
                      {statuses.find(s => s.id === selectedTicket.status)?.name}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(selectedTicket.priority)}`}>
                      {priorities.find(p => p.id === selectedTicket.priority)?.name}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="font-semibold text-gray-900 mb-2">Original Message</div>
                  <p className="text-gray-600">{selectedTicket.description}</p>
                  <div className="text-sm text-gray-500 mt-2">
                    Created: {formatDate(selectedTicket.createdAt)}
                  </div>
                </div>

                {selectedTicket.responses.map((response) => (
                  <div
                    key={response.id}
                    className={`rounded-lg p-4 ${
                      response.isAdmin ? 'bg-blue-50 border-l-4 border-blue-500' : 'bg-green-50 border-l-4 border-green-500'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <div className="font-semibold text-gray-900">{response.author}</div>
                      <div className="text-sm text-gray-500">{formatDate(response.timestamp)}</div>
                    </div>
                    <p className="text-gray-600">{response.message}</p>
                  </div>
                ))}

                {selectedTicket.status !== 'resolved' && selectedTicket.status !== 'closed' && (
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="font-semibold text-gray-900 mb-2">Add Response</div>
                    <textarea
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Type your response here..."
                    />
                    <div className="flex justify-end mt-3">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                        Send Response
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;