import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import AdminDashboard from './AdminDashboard';
import ServiceRequestPopup from './ServiceRequestPopup';
import DataTable from './DataTable';
import { NotificationProvider } from './NotificationSystem';

// Import existing admin components
import ManageServices from './ManageServices';
import ManageOrders from './ManageOrders';
import ManageUsers from './ManageUsers';
import ManageWithdrawals from './ManageWithdrawals';
import WalletManagementAdmin from './WalletManagementAdmin';
import ManageTickets from './ManageTickets';

const AdminPanel = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showServicePopup, setShowServicePopup] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'order',
      title: 'New Order Received',
      message: 'Logo Design service ordered by Sarah Wilson',
      time: '2 minutes ago',
      read: false
    },
    {
      id: 2,
      type: 'withdrawal',
      title: 'Withdrawal Request',
      message: 'John Doe requested ₹5,000 withdrawal',
      time: '15 minutes ago',
      read: false
    },
    {
      id: 3,
      type: 'user',
      title: 'New User Registration',
      message: 'Emily Davis joined as affiliate',
      time: '1 hour ago',
      read: true
    }
  ]);

  // Check if user has admin privileges
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      // Redirect to login or show unauthorized message
      console.log('Unauthorized access to admin panel');
    }
  }, [user]);

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <AdminDashboard onServiceRequest={handleServiceRequest} />;
      case 'services':
        return <ManageServices />;
      case 'orders':
        return <ManageOrders />;
      case 'users':
        return <ManageUsers />;
      case 'withdrawals':
        return <ManageWithdrawals />;
      case 'wallets':
        return <WalletManagementAdmin />;
      case 'tickets':
        return <ManageTickets />;
      default:
        return <AdminDashboard onServiceRequest={handleServiceRequest} />;
    }
  };

  const handleServiceRequest = (service) => {
    setSelectedService(service);
    setShowServicePopup(true);
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-gray-400">You don't have permission to access the admin panel.</p>
        </div>
      </div>
    );
  }

  return (
    <NotificationProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        {/* Header */}
        <AdminHeader 
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <div className="flex">
          {/* Sidebar */}
          <AdminSidebar 
            collapsed={sidebarCollapsed}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
          />

          {/* Main Content */}
          <main className={`flex-1 transition-all duration-300 ${
            sidebarCollapsed ? 'ml-0 lg:ml-20' : 'ml-0 lg:ml-64'
          } pt-16`}>
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {renderActiveSection()}
            </motion.div>
          </main>
        </div>

        {/* Service Request Popup */}
        <ServiceRequestPopup
          isOpen={showServicePopup}
          onClose={() => setShowServicePopup(false)}
          service={selectedService}
        />

        {/* Mobile Overlay */}
        {!sidebarCollapsed && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarCollapsed(true)}
          />
        )}
      </div>
    </NotificationProvider>
  );
};

export default AdminPanel;