import React, { useState, useEffect } from 'react';
import Card, { StatsCard } from '../Common/Card';
import Modal, { ConfirmationModal } from '../Common/Modal';
import Button from '../Common/Button';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDateRange, setFilterDateRange] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [orderToRefund, setOrderToRefund] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [ordersPerPage] = useState(10);

  // Mock order data
  useEffect(() => {
    const mockOrders = [
      {
        id: 'ORD-001',
        customerName: 'John Doe',
        customerEmail: 'john@example.com',
        customerAvatar: '👨‍💼',
        serviceName: 'Social Media Management',
        serviceCategory: 'Marketing',
        amount: 299.99,
        commission: 29.99,
        status: 'completed',
        paymentMethod: 'Credit Card',
        paymentStatus: 'paid',
        orderDate: '2024-01-20',
        completedDate: '2024-01-22',
        referralCode: 'JD123456',
        referrerName: 'Jane Smith',
        referrerCommission: 15.00,
        notes: 'Customer requested expedited delivery',
        trackingNumber: 'TRK-001-2024'
      },
      {
        id: 'ORD-002',
        customerName: 'Sarah Wilson',
        customerEmail: 'sarah@example.com',
        customerAvatar: '👩‍🎨',
        serviceName: 'Logo Design',
        serviceCategory: 'Design',
        amount: 99.99,
        commission: 9.99,
        status: 'processing',
        paymentMethod: 'PayPal',
        paymentStatus: 'paid',
        orderDate: '2024-01-19',
        completedDate: null,
        referralCode: 'SW901234',
        referrerName: 'Mike Johnson',
        referrerCommission: 5.00,
        notes: 'Customer provided brand guidelines',
        trackingNumber: 'TRK-002-2024'
      },
      {
        id: 'ORD-003',
        customerName: 'Mike Johnson',
        customerEmail: 'mike@example.com',
        customerAvatar: '👨‍💻',
        serviceName: 'SEO Optimization',
        serviceCategory: 'Marketing',
        amount: 199.99,
        commission: 19.99,
        status: 'pending',
        paymentMethod: 'Crypto',
        paymentStatus: 'pending',
        orderDate: '2024-01-18',
        completedDate: null,
        referralCode: null,
        referrerName: null,
        referrerCommission: 0,
        notes: 'Waiting for payment confirmation',
        trackingNumber: 'TRK-003-2024'
      },
      {
        id: 'ORD-004',
        customerName: 'Emily Davis',
        customerEmail: 'emily@example.com',
        customerAvatar: '👩‍💼',
        serviceName: 'Web Development',
        serviceCategory: 'Development',
        amount: 599.99,
        commission: 59.99,
        status: 'cancelled',
        paymentMethod: 'Credit Card',
        paymentStatus: 'refunded',
        orderDate: '2024-01-17',
        completedDate: null,
        referralCode: 'ED456789',
        referrerName: 'David Brown',
        referrerCommission: 30.00,
        notes: 'Customer cancelled due to timeline constraints',
        trackingNumber: 'TRK-004-2024'
      },
      {
        id: 'ORD-005',
        customerName: 'David Brown',
        customerEmail: 'david@example.com',
        customerAvatar: '👨‍🔧',
        serviceName: 'Content Writing',
        serviceCategory: 'Writing',
        amount: 79.99,
        commission: 7.99,
        status: 'delivered',
        paymentMethod: 'Credit Card',
        paymentStatus: 'paid',
        orderDate: '2024-01-16',
        completedDate: '2024-01-18',
        referralCode: null,
        referrerName: null,
        referrerCommission: 0,
        notes: 'Content delivered ahead of schedule',
        trackingNumber: 'TRK-005-2024'
      },
      {
        id: 'ORD-006',
        customerName: 'Lisa Anderson',
        customerEmail: 'lisa@example.com',
        customerAvatar: '👩‍🏫',
        serviceName: 'Video Editing',
        serviceCategory: 'Media',
        amount: 149.99,
        commission: 14.99,
        status: 'refunded',
        paymentMethod: 'PayPal',
        paymentStatus: 'refunded',
        orderDate: '2024-01-15',
        completedDate: null,
        referralCode: 'LA789012',
        referrerName: 'Sarah Wilson',
        referrerCommission: 7.50,
        notes: 'Refund processed due to quality issues',
        trackingNumber: 'TRK-006-2024'
      }
    ];
    setOrders(mockOrders);
    setFilteredOrders(mockOrders);
  }, []);

  // Filter orders based on search and filters
  useEffect(() => {
    let filtered = orders.filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
      
      // Date range filter logic would go here
      const matchesDateRange = true; // Simplified for now
      
      return matchesSearch && matchesStatus && matchesDateRange;
    });
    
    setFilteredOrders(filtered);
    setCurrentPage(1);
  }, [searchTerm, filterStatus, filterDateRange, orders]);

  // Calculate statistics
  const stats = {
    totalOrders: orders.length,
    completedOrders: orders.filter(o => o.status === 'completed' || o.status === 'delivered').length,
    pendingOrders: orders.filter(o => o.status === 'pending' || o.status === 'processing').length,
    totalRevenue: orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.amount, 0)
  };

  // Pagination
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { 
        ...order, 
        status: newStatus,
        completedDate: newStatus === 'completed' || newStatus === 'delivered' ? new Date().toISOString().split('T')[0] : order.completedDate
      } : order
    ));
  };

  const handleRefundOrder = (order) => {
    setOrderToRefund(order);
    setShowRefundModal(true);
  };

  const confirmRefundOrder = () => {
    setOrders(orders.map(order => 
      order.id === orderToRefund.id ? { 
        ...order, 
        status: 'refunded',
        paymentStatus: 'refunded'
      } : order
    ));
    setShowRefundModal(false);
    setOrderToRefund(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'delivered': return 'text-blue-600 bg-blue-100';
      case 'processing': return 'text-yellow-600 bg-yellow-100';
      case 'pending': return 'text-orange-600 bg-orange-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      case 'refunded': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'refunded': return 'text-purple-600 bg-purple-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Orders</h1>
          <p className="text-gray-600 mt-1">Track and manage customer orders</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            Export Orders
          </Button>
          <Button variant="primary">
            Create Order
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Orders"
          value={stats.totalOrders}
          icon="📦"
          color="blue"
        />
        <StatsCard
          title="Completed Orders"
          value={stats.completedOrders}
          icon="✅"
          color="green"
        />
        <StatsCard
          title="Pending Orders"
          value={stats.pendingOrders}
          icon="⏳"
          color="yellow"
        />
        <StatsCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toFixed(2)}`}
          icon="💰"
          color="purple"
        />
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Orders
            </label>
            <input
              type="text"
              placeholder="Search by order ID, customer, service..."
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
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <select
              value={filterDateRange}
              onChange={(e) => setFilterDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => {
                setSearchTerm('');
                setFilterStatus('all');
                setFilterDateRange('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount & Commission
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{order.id}</div>
                      <div className="text-sm text-gray-500">Tracking: {order.trackingNumber}</div>
                      <div className="text-sm text-gray-500">Date: {order.orderDate}</div>
                      {order.completedDate && (
                        <div className="text-sm text-gray-500">Completed: {order.completedDate}</div>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">{order.customerAvatar}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{order.customerName}</div>
                        <div className="text-sm text-gray-500">{order.customerEmail}</div>
                        {order.referrerName && (
                          <div className="text-xs text-blue-600">Referred by: {order.referrerName}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{order.serviceName}</div>
                    <div className="text-sm text-gray-500">{order.serviceCategory}</div>
                    <div className="text-sm text-gray-500">{order.paymentMethod}</div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">${order.amount.toFixed(2)}</div>
                    <div className="text-sm text-gray-500">Commission: ${order.commission.toFixed(2)}</div>
                    {order.referrerCommission > 0 && (
                      <div className="text-xs text-blue-600">Referrer: ${order.referrerCommission.toFixed(2)}</div>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col space-y-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPaymentStatusColor(order.paymentStatus)}`}>
                        {order.paymentStatus}
                      </span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex flex-col space-y-2">
                      <button
                        onClick={() => handleViewOrder(order)}
                        className="text-blue-600 hover:text-blue-900 text-left"
                      >
                        View Details
                      </button>
                      
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="completed">Completed</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      
                      {order.paymentStatus === 'paid' && order.status !== 'refunded' && (
                        <button
                          onClick={() => handleRefundOrder(order)}
                          className="text-red-600 hover:text-red-900 text-left"
                        >
                          Refund
                        </button>
                      )}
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
              Showing {indexOfFirstOrder + 1} to {Math.min(indexOfLastOrder, filteredOrders.length)} of {filteredOrders.length} results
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

      {/* Order Details Modal */}
      <Modal
        isOpen={showOrderModal}
        onClose={() => setShowOrderModal(false)}
        title={selectedOrder ? `Order Details - ${selectedOrder.id}` : 'Order Details'}
        size="large"
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Order Information</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Order ID:</span> {selectedOrder.id}</div>
                  <div><span className="font-medium">Tracking Number:</span> {selectedOrder.trackingNumber}</div>
                  <div><span className="font-medium">Order Date:</span> {selectedOrder.orderDate}</div>
                  {selectedOrder.completedDate && (
                    <div><span className="font-medium">Completed Date:</span> {selectedOrder.completedDate}</div>
                  )}
                  <div>
                    <span className="font-medium">Status:</span>
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedOrder.status)}`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Customer Information</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Name:</span> {selectedOrder.customerName}</div>
                  <div><span className="font-medium">Email:</span> {selectedOrder.customerEmail}</div>
                  {selectedOrder.referrerName && (
                    <div><span className="font-medium">Referred by:</span> {selectedOrder.referrerName}</div>
                  )}
                  {selectedOrder.referralCode && (
                    <div><span className="font-medium">Referral Code:</span> {selectedOrder.referralCode}</div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Service Details</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Service:</span> {selectedOrder.serviceName}</div>
                  <div><span className="font-medium">Category:</span> {selectedOrder.serviceCategory}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Payment Information</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Amount:</span> ${selectedOrder.amount.toFixed(2)}</div>
                  <div><span className="font-medium">Commission:</span> ${selectedOrder.commission.toFixed(2)}</div>
                  {selectedOrder.referrerCommission > 0 && (
                    <div><span className="font-medium">Referrer Commission:</span> ${selectedOrder.referrerCommission.toFixed(2)}</div>
                  )}
                  <div><span className="font-medium">Payment Method:</span> {selectedOrder.paymentMethod}</div>
                  <div>
                    <span className="font-medium">Payment Status:</span>
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getPaymentStatusColor(selectedOrder.paymentStatus)}`}>
                      {selectedOrder.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {selectedOrder.notes && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Notes</h4>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedOrder.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Refund Confirmation Modal */}
      <ConfirmationModal
        isOpen={showRefundModal}
        onClose={() => setShowRefundModal(false)}
        onConfirm={confirmRefundOrder}
        title="Refund Order"
        message={`Are you sure you want to refund order ${orderToRefund?.id}? This will refund $${orderToRefund?.amount.toFixed(2)} to the customer.`}
        type="warning"
        confirmText="Process Refund"
        cancelText="Cancel"
      />
    </div>
  );
};

export default ManageOrders;