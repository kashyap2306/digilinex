import React from 'react';
import { motion } from 'framer-motion';
import {
  HomeIcon,
  CubeIcon,
  UsersIcon,
  ShoppingBagIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  BanknotesIcon,
  TicketIcon,
  WalletIcon
} from '@heroicons/react/24/outline';

const AdminSidebar = ({ activeSection, setActiveSection, collapsed, setCollapsed }) => {
  const menuItems = [
    {
      id: 'dashboard',
      name: 'Dashboard',
      icon: HomeIcon,
      description: 'Overview & Analytics'
    },
    {
      id: 'services',
      name: 'Services',
      icon: CubeIcon,
      description: 'Manage Services'
    },
    {
      id: 'orders',
      name: 'Orders',
      icon: ShoppingBagIcon,
      description: 'Order Management'
    },
    {
      id: 'users',
      name: 'Users',
      icon: UsersIcon,
      description: 'User Management'
    },
    {
      id: 'withdrawals',
      name: 'Withdrawals',
      icon: BanknotesIcon,
      description: 'Withdrawal Requests'
    },
    {
      id: 'wallets',
      name: 'Wallets',
      icon: WalletIcon,
      description: 'Wallet Management'
    },
    {
      id: 'tickets',
      name: 'Support',
      icon: TicketIcon,
      description: 'Support Tickets'
    },
    {
      id: 'analytics',
      name: 'Analytics',
      icon: ChartBarIcon,
      description: 'Reports & Insights'
    },
    {
      id: 'settings',
      name: 'Settings',
      icon: Cog6ToothIcon,
      description: 'System Settings'
    }
  ];

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0, width: collapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed left-0 top-0 h-full bg-gray-800/95 backdrop-blur-xl border-r border-gray-700/50 z-50 ${
        collapsed ? 'w-16' : 'w-64'
      } ${collapsed ? 'lg:translate-x-0 -translate-x-full' : 'lg:translate-x-0 translate-x-0'}`}
    >
      {/* Logo Section */}
      <div className="flex items-center justify-center h-16 border-b border-gray-700/50">
        {collapsed ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center"
          >
            <span className="text-white font-bold text-sm">D</span>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-3"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">DigiLinex</h2>
              <p className="text-gray-400 text-xs">Admin Panel</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 py-6">
        <div className="space-y-2 px-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl transition-all duration-300 group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white border border-blue-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-r-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}

                <Icon className={`w-6 h-6 transition-colors ${
                  isActive ? 'text-blue-400' : 'text-gray-400 group-hover:text-white'
                }`} />
                
                {!collapsed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-1 text-left"
                  >
                    <p className={`font-medium ${
                      isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'
                    }`}>
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 group-hover:text-gray-400">
                      {item.description}
                    </p>
                  </motion.div>
                )}

                {/* Tooltip for collapsed state */}
                {collapsed && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg shadow-lg border border-gray-700 whitespace-nowrap z-50 pointer-events-none"
                  >
                    {item.name}
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-800 border-l border-b border-gray-700 rotate-45"></div>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-gray-700/50">
        <motion.button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-3 rounded-xl bg-gray-700/50 hover:bg-gray-600/50 text-gray-400 hover:text-white transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.svg
            animate={{ rotate: collapsed ? 0 : 180 }}
            transition={{ duration: 0.3 }}
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </motion.svg>
        </motion.button>
      </div>

      {/* Footer */}
      {!collapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 border-t border-gray-700/50"
        >
          <div className="text-center">
            <p className="text-xs text-gray-500">DigiLinex Admin v1.0</p>
            <p className="text-xs text-gray-600 mt-1">© 2025 All rights reserved</p>
          </div>
        </motion.div>
      )}
    </motion.aside>
  );
};

export default AdminSidebar;