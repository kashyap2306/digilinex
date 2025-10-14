import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import NotificationBell from './NotificationBell';
import ThemeToggle from './ThemeToggle';
import SearchButton from './SearchButton';
import ShortcutsButton from './ShortcutsButton';
import ShortcutsPanel from './ShortcutsPanel';
import ExportButton from './ExportButton';
import DataExport from './DataExport';
import MobileNavigation from './MobileNavigation';
import AffiliateSignupForm from '../Affiliate/AffiliateSignupForm';
import { 
  CogIcon, 
  UserGroupIcon, 
  XMarkIcon,
  SparklesIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

const DashboardNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShortcutsPanelOpen, setIsShortcutsPanelOpen] = useState(false);
  const [isDataExportOpen, setIsDataExportOpen] = useState(false);

  const [isServicePopupOpen, setIsServicePopupOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState({
    id: 'user123',
    name: 'John Doe',
    email: 'john@example.com',
    isAffiliateApproved: false, // This would come from your auth/user context
    affiliateStatus: 'pending' // 'pending', 'approved', 'rejected', null
  });

  const handleAffiliateSubmit = (formData) => {
    // Handle affiliate application submission
    console.log('Affiliate application submitted:', formData);
    
    // In a real app, you would send this to your backend
    // For now, we'll simulate setting the status to pending
    setCurrentUser(prev => ({
      ...prev,
      affiliateStatus: 'pending'
    }));
    
    // Show success message or notification
    alert('Your affiliate application has been submitted! We will review it and get back to you soon.');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      addNotification('Logged out successfully', 'success');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      addNotification('Failed to logout', 'error');
    }
  };

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
        </svg>
      )
    },
    {
      name: 'Commission & Rewards',
      path: '/commission',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17a4 4 0 100-8 4 4 0 000 8z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      name: 'Rewards',
      path: '/rewards',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      )
    },
    {
      name: 'Levels',
      path: '/levels',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      name: 'Referrals',
      path: '/referrals',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      name: 'Wallet',
      path: '/wallet',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      )
    },
    {
      name: 'Orders',
      path: '/orders',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )
    },
    {
      name: 'More Digital Products',
      path: '/more-digital-products',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h3l2 3h7a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11h8M8 15h6" />
        </svg>
      )
    },
    {
      name: 'Transactions',
      path: '/transactions',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      name: 'Support',
      path: '/support',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 109.75 9.75A9.75 9.75 0 0012 2.25z" />
        </svg>
      )
    },
    {
      name: 'Get Service',
      isButton: true,
      action: () => setIsServicePopupOpen(true),
      icon: <CogIcon className="w-5 h-5" />,
      className: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
    },
    {
      name: 'Affiliate Partner Program',
      path: '/affiliate-program',
      icon: <UserGroupIcon className="w-5 h-5" />
    }
  ];

  const adminMenuItems = [
    {
      name: 'Manage Users',
      path: '/admin/users',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      )
    },
    {
      name: 'Manage Services',
      path: '/admin/services',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      name: 'Manage Orders',
      path: '/admin/orders',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      )
    },
    {
      name: 'Affiliate Requests',
      path: '/admin/affiliate-requests',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      name: 'Withdrawals',
      path: '/admin/withdrawals',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50 lg:bg-gray-900/95 lg:backdrop-blur-sm lg:border-r lg:border-gray-700/50">
        <div className="flex flex-col flex-grow pt-6 pb-4 overflow-y-auto">
          {/* Logo */}
          <div className="px-6 mb-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <span className="text-white font-bold text-lg">DL</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors duration-300">DigiLinex</span>
            </Link>
          </div>

          {/* User Info */}
          <div className="px-6 mb-8">
            <div className="flex items-center p-4 bg-gray-800/60 rounded-2xl border border-gray-700/50 backdrop-blur-sm hover:bg-gray-800/80 transition-all duration-300 hover:border-gray-600/50 hover:shadow-lg">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-semibold text-lg">
                  {currentUser?.displayName?.charAt(0) || currentUser?.email?.charAt(0) || 'U'}
                </span>
              </div>
              <div className="ml-4 flex-1 min-w-0">
                <p className="text-base font-semibold text-white truncate">
                  {currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User'}
                </p>
                <p className="text-sm text-gray-400 truncate">
                  {currentUser?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-1">
            {menuItems.filter(item => !item.hidden).map((item) => (
              item.isButton ? (
                <button
                  key={item.name}
                  onClick={item.action}
                  className={`group flex items-center w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 gap-3 hover:scale-[1.02] ${
                    item.className || 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/70 hover:to-gray-700/70 hover:text-white hover:shadow-lg hover:border-gray-600/30 border border-transparent'
                  }`}
                >
                  <span className="flex-shrink-0 w-5 h-5 transition-all duration-300 group-hover:scale-110">
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.name}</span>
                </button>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 gap-3 hover:scale-[1.02] border ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-cyan-600/90 to-purple-600/90 text-white shadow-lg border-cyan-500/50 backdrop-blur-sm'
                      : 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/70 hover:to-gray-700/70 hover:text-white hover:shadow-lg hover:border-gray-600/30 border-transparent'
                  }`}
                  onClick={() => {
                    // Don't close menu when clicking Wallet to allow tab navigation
                    if (item.name !== 'Wallet') {
                      // For other items, close the menu after navigation
                    }
                  }}
                >
                  <span className={`flex-shrink-0 w-5 h-5 transition-all duration-300 group-hover:scale-110 ${
                    isActive(item.path) ? 'text-cyan-200' : 'text-gray-400 group-hover:text-cyan-400'
                  }`}>
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            ))}

            {/* Admin Section */}
            {currentUser?.role === 'admin' && (
              <>
                <div className="pt-8 mt-6 border-t border-gray-700/50">
                  <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <SparklesIcon className="w-4 h-4" />
                    Admin Panel
                  </p>
                </div>
                {adminMenuItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 gap-3 hover:scale-[1.02] border ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-red-600/90 to-pink-600/90 text-white shadow-lg border-red-500/50 backdrop-blur-sm'
                        : 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/70 hover:to-gray-700/70 hover:text-white hover:shadow-lg hover:border-gray-600/30 border-transparent'
                    }`}
                  >
                    <span className={`flex-shrink-0 w-5 h-5 transition-all duration-300 group-hover:scale-110 ${
                      isActive(item.path) ? 'text-red-200' : 'text-gray-400 group-hover:text-red-400'
                    }`}>
                      {item.icon}
                    </span>
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ))}
              </>
            )}
          </nav>

          {/* Logout Button */}
          <div className="flex-shrink-0 px-4 pb-6 pt-4 border-t border-gray-700/50 bg-gray-800/20">
            <button
              onClick={handleLogout}
              className="group flex items-center w-full px-4 py-3 text-sm font-semibold text-red-400 rounded-xl hover:bg-red-900/40 hover:text-red-300 transition-all duration-300 border border-red-400/20 hover:border-red-400/50 hover:shadow-lg hover:scale-[1.02]"
            >
              <svg className="mr-4 flex-shrink-0 w-5 h-5 transition-all duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Top Navigation */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between h-16 px-4 bg-gray-900/95 backdrop-blur-sm border-b border-gray-700/50">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="relative inline-flex items-center justify-center p-2 rounded-xl text-gray-400 hover:text-gray-300 hover:bg-gray-800/60 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-500 transition-all duration-300 hover:scale-105"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              {/* Top line */}
              <span
                className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                }`}
              />
              {/* Middle line */}
              <span
                className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out mt-1 ${
                  isMobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              {/* Bottom line */}
              <span
                className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out mt-1 ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                }`}
              />
            </div>
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
              <span className="text-white font-bold text-sm">DL</span>
            </div>
            <span className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">DigiLinex</span>
          </Link>

          {/* Right side - Search, Shortcuts, Export, Theme, Notifications and User menu */}
          <div className="flex items-center space-x-2">
            {/* Search Button */}
            <SearchButton />
            
            {/* Shortcuts Button */}
            <ShortcutsButton 
              onClick={() => setIsShortcutsPanelOpen(!isShortcutsPanelOpen)}
              isActive={isShortcutsPanelOpen}
            />
            
            {/* Export Button */}
            <ExportButton 
              onClick={() => setIsDataExportOpen(!isDataExportOpen)}
              isActive={isDataExportOpen}
            />
            
            {/* Theme Toggle */}
            <ThemeToggle />
            
            {/* Notification Bell */}
            <NotificationBell />

            {/* User menu button */}
            <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center p-2 rounded-full text-gray-400 hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 hover:bg-gray-800/60 transition-all duration-300 hover:scale-105"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-semibold text-sm">
                  {currentUser?.displayName?.charAt(0) || currentUser?.email?.charAt(0) || 'U'}
                </span>
              </div>
            </button>

            {/* User dropdown */}
            <AnimatePresence>
              {isUserMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.1 }}
                  className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg py-1 z-50 border border-gray-700"
                >
                  <div className="px-4 py-2 border-b border-gray-700">
                    <p className="text-sm font-medium text-white truncate">
                      {currentUser?.displayName || 'User'}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {currentUser?.email}
                    </p>
                  </div>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 hover:text-red-300"
                  >
                    Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              />

              {/* Mobile menu panel */}
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-900/90 backdrop-blur-sm border-r border-gray-700/50 shadow-xl lg:hidden"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700/50 bg-gray-800/50">
                    {/* Close Button Only - Logo removed to avoid duplication */}
                    <div className="flex-1" />
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-700/50 transition-all duration-300 hover:scale-105"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    {menuItems.filter(item => !item.hidden).map((item) => (
                      item.isButton ? (
                        <button
                          key={item.name}
                          onClick={item.action}
                          className={`group flex items-center w-full px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 gap-3 hover:scale-[1.02] ${
                            item.className || 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/70 hover:to-gray-700/70 hover:text-white hover:shadow-lg hover:border-gray-600/30 border border-transparent'
                          }`}
                        >
                          <span className="flex-shrink-0 w-5 h-5 transition-all duration-300 group-hover:scale-110">
                            {item.icon}
                          </span>
                          <span className="font-medium">{item.name}</span>
                        </button>
                      ) : (
                        <Link
                          key={item.name}
                          to={item.path}
                          className={`group flex items-center px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 gap-3 hover:scale-[1.02] border ${
                            isActive(item.path)
                              ? 'bg-gradient-to-r from-cyan-600/90 to-purple-600/90 text-white shadow-lg border-cyan-500/50 backdrop-blur-sm'
                              : 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/70 hover:to-gray-700/70 hover:text-white hover:shadow-lg hover:border-gray-600/30 border-transparent'
                          }`}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <span className={`flex-shrink-0 w-5 h-5 transition-all duration-300 group-hover:scale-110 ${isActive(item.path) ? 'text-cyan-200' : 'text-gray-400 group-hover:text-cyan-400'}`}>
                            {item.icon}
                          </span>
                          <span className="font-medium">{item.name}</span>
                        </Link>
                      )
                    ))}

                    {/* Admin Section */}
                    {currentUser?.role === 'admin' && (
                      <>
                        <div className="pt-8 mt-6 border-t border-gray-700/50">
                          <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <SparklesIcon className="w-4 h-4" />
                            Admin Panel
                          </p>
                        </div>
                        {adminMenuItems.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className={`group flex items-center px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 gap-3 hover:scale-[1.02] border ${
                              isActive(item.path)
                                ? 'bg-gradient-to-r from-red-600/90 to-pink-600/90 text-white shadow-lg border-red-500/50 backdrop-blur-sm'
                                : 'text-gray-300 hover:bg-gradient-to-r hover:from-gray-800/70 hover:to-gray-700/70 hover:text-white hover:shadow-lg hover:border-gray-600/30 border-transparent'
                            }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            <span className={`flex-shrink-0 w-5 h-5 transition-all duration-300 group-hover:scale-110 ${isActive(item.path) ? 'text-red-200' : 'text-gray-400 group-hover:text-red-400'}`}>
                              {item.icon}
                            </span>
                            <span className="font-medium">{item.name}</span>
                          </Link>
                        ))}
                      </>
                    )}
                  </div>

                  <div className="flex-shrink-0 px-4 pb-6 pt-4 border-t border-gray-700/50 bg-gray-800/20">
                    <button
                      onClick={handleLogout}
                      className="group flex items-center w-full px-4 py-3 text-base font-semibold text-red-400 rounded-xl hover:bg-red-900/40 hover:text-red-300 transition-all duration-300 border border-red-400/20 hover:border-red-400/50 hover:shadow-lg hover:scale-[1.02]"
                    >
                      <svg className="mr-4 flex-shrink-0 w-5 h-5 transition-all duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span className="font-medium">Logout</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Click outside handlers */}
      {isUserMenuOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}

      {/* Mobile Navigation */}
      <MobileNavigation 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        menuItems={[...menuItems, ...adminMenuItems]}
      />

      {/* Shortcuts Panel */}
      <ShortcutsPanel 
        isOpen={isShortcutsPanelOpen}
        onToggle={() => setIsShortcutsPanelOpen(!isShortcutsPanelOpen)}
      />

      {/* Data Export Modal */}
      <DataExport 
        isOpen={isDataExportOpen}
        onClose={() => setIsDataExportOpen(false)}
      />



      {/* Service Popup Modal */}
      <AnimatePresence>
        {isServicePopupOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setIsServicePopupOpen(false)}
            />
            
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
                {/* Close Button */}
                <button
                  onClick={() => setIsServicePopupOpen(false)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-200"
                >
                  <XMarkIcon className="w-5 h-5 text-white" />
                </button>

                {/* Header */}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CogIcon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Get Professional Services</h2>
                  <p className="text-gray-300">Choose from our premium service offerings</p>
                </div>

                {/* Services Grid */}
                <div className="space-y-3 mb-6">
                  {[
                    { name: 'Website Development', icon: '🌐', price: 'From $1,499' },
                    { name: 'Crypto Token Creation', icon: '🪙', price: 'From $2,999' },
                    { name: 'Chatbot Development', icon: '🤖', price: 'From $999' },
                    { name: 'Mobile App Development', icon: '📱', price: 'From $3,999' }
                  ].map((service, index) => (
                    <motion.button
                      key={service.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="w-full bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-4 text-left transition-all duration-200 group"
                      onClick={() => {
                        setIsServicePopupOpen(false);
                        navigate('/services');
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{service.icon}</span>
                          <div>
                            <h3 className="text-white font-medium group-hover:text-cyan-300 transition-colors">
                              {service.name}
                            </h3>
                            <p className="text-gray-400 text-sm">{service.price}</p>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-gray-400 group-hover:text-cyan-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsServicePopupOpen(false);
                    navigate('/services');
                  }}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg"
                >
                  View All Services
                </motion.button>

                {/* Contact Info */}
                <div className="mt-4 text-center">
                  <p className="text-gray-400 text-sm mb-2">Need custom solutions?</p>
                  <button
                    onClick={() => {
                      setIsServicePopupOpen(false);
                      navigate('/support');
                    }}
                    className="text-cyan-400 hover:text-cyan-300 font-medium text-sm flex items-center justify-center space-x-1 mx-auto transition-colors"
                  >
                    <ChatBubbleLeftRightIcon className="w-4 h-4" />
                    <span>Contact Support</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default DashboardNav;