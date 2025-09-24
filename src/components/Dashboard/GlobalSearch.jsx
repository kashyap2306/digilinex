import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const GlobalSearch = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [activeFilter, setActiveFilter] = useState('all');
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Search categories and filters
  const filters = [
    { id: 'all', name: 'All', icon: '🔍', color: 'blue' },
    { id: 'pages', name: 'Pages', icon: '📄', color: 'green' },
    { id: 'users', name: 'Users', icon: '👥', color: 'purple' },
    { id: 'orders', name: 'Orders', icon: '📦', color: 'orange' },
    { id: 'services', name: 'Services', icon: '⚙️', color: 'cyan' },
    { id: 'settings', name: 'Settings', icon: '🔧', color: 'gray' }
  ];

  // Mock searchable data
  const searchableData = [
    // Pages
    { id: 'dashboard', type: 'pages', title: 'Dashboard', description: 'Main dashboard overview', path: '/dashboard', icon: '📊' },
    { id: 'orders', type: 'pages', title: 'Orders', description: 'View and manage orders', path: '/orders', icon: '📦' },
    { id: 'wallet', type: 'pages', title: 'Wallet', description: 'Manage your wallet and transactions', path: '/wallet', icon: '💰' },
    { id: 'referrals', type: 'pages', title: 'Referrals', description: 'Track referral performance', path: '/referrals', icon: '👥' },
    { id: 'profile', type: 'pages', title: 'Profile', description: 'User profile settings', path: '/profile', icon: '👤' },
    { id: 'rewards', type: 'pages', title: 'Rewards', description: 'View available rewards', path: '/rewards', icon: '🏆' },
    { id: 'levels', type: 'pages', title: 'Levels', description: 'User level progression', path: '/levels', icon: '📈' },
    
    // Users (mock data)
    { id: 'user1', type: 'users', title: 'John Doe', description: 'Premium member since 2023', email: 'john@example.com', icon: '👤' },
    { id: 'user2', type: 'users', title: 'Jane Smith', description: 'Gold level referrer', email: 'jane@example.com', icon: '👤' },
    { id: 'user3', type: 'users', title: 'Mike Johnson', description: 'Active user', email: 'mike@example.com', icon: '👤' },
    
    // Orders (mock data)
    { id: 'order1', type: 'orders', title: 'Order #12345', description: 'Digital Marketing Package - $299', status: 'completed', icon: '📦' },
    { id: 'order2', type: 'orders', title: 'Order #12346', description: 'SEO Optimization - $199', status: 'pending', icon: '📦' },
    { id: 'order3', type: 'orders', title: 'Order #12347', description: 'Social Media Management - $149', status: 'processing', icon: '📦' },
    
    // Services
    { id: 'service1', type: 'services', title: 'Digital Marketing', description: 'Comprehensive digital marketing solutions', price: '$299', icon: '📱' },
    { id: 'service2', type: 'services', title: 'SEO Optimization', description: 'Search engine optimization services', price: '$199', icon: '🔍' },
    { id: 'service3', type: 'services', title: 'Social Media Management', description: 'Professional social media management', price: '$149', icon: '📱' },
    { id: 'service4', type: 'services', title: 'Web Development', description: 'Custom web development services', price: '$499', icon: '💻' },
    
    // Settings
    { id: 'notifications', type: 'settings', title: 'Notification Settings', description: 'Configure notification preferences', action: 'settings', icon: '🔔' },
    { id: 'security', type: 'settings', title: 'Security Settings', description: 'Manage account security', action: 'security', icon: '🔒' },
    { id: 'billing', type: 'settings', title: 'Billing Settings', description: 'Payment and billing information', action: 'billing', icon: '💳' },
    { id: 'privacy', type: 'settings', title: 'Privacy Settings', description: 'Privacy and data preferences', action: 'privacy', icon: '🛡️' }
  ];

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Search function with debouncing
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSelectedIndex(-1);
      return;
    }

    setLoading(true);
    const timeoutId = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, activeFilter]);

  const performSearch = (searchQuery) => {
    const lowercaseQuery = searchQuery.toLowerCase();
    
    let filteredData = searchableData;
    if (activeFilter !== 'all') {
      filteredData = searchableData.filter(item => item.type === activeFilter);
    }

    const searchResults = filteredData.filter(item => {
      const titleMatch = item.title.toLowerCase().includes(lowercaseQuery);
      const descriptionMatch = item.description.toLowerCase().includes(lowercaseQuery);
      const emailMatch = item.email?.toLowerCase().includes(lowercaseQuery);
      
      return titleMatch || descriptionMatch || emailMatch;
    });

    // Sort results by relevance
    const sortedResults = searchResults.sort((a, b) => {
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      const aStartsWith = aTitle.startsWith(lowercaseQuery);
      const bStartsWith = bTitle.startsWith(lowercaseQuery);
      
      if (aStartsWith && !bStartsWith) return -1;
      if (!aStartsWith && bStartsWith) return 1;
      
      return aTitle.localeCompare(bTitle);
    });

    setResults(sortedResults.slice(0, 10)); // Limit to 10 results
    setSelectedIndex(-1);
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && results[selectedIndex]) {
        handleResultClick(results[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const handleResultClick = (result) => {
    // Save to recent searches
    const newRecentSearches = [
      { query, result: result.title, timestamp: Date.now() },
      ...recentSearches.filter(item => item.result !== result.title).slice(0, 4)
    ];
    setRecentSearches(newRecentSearches);
    localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches));

    // Navigate or perform action
    if (result.path) {
      navigate(result.path);
    } else if (result.action) {
      // Handle settings actions
      console.log(`Opening ${result.action} settings`);
    }

    onClose();
    setQuery('');
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const getFilterColor = (color) => {
    const colors = {
      blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      green: 'bg-green-500/20 text-green-400 border-green-500/30',
      purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      cyan: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      gray: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    };
    return colors[color] || colors.blue;
  };

  const getResultTypeColor = (type) => {
    const colors = {
      pages: 'text-green-400',
      users: 'text-purple-400',
      orders: 'text-orange-400',
      services: 'text-cyan-400',
      settings: 'text-gray-400'
    };
    return colors[type] || 'text-blue-400';
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: -20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: -20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[70vh] overflow-hidden shadow-2xl"
      >
        {/* Search Header */}
        <div className="p-6 border-b border-gray-700/50">
          <div className="flex items-center space-x-3 mb-4">
            <div className="text-gray-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search pages, users, orders, services..."
              className="flex-1 bg-transparent text-white text-lg placeholder-gray-400 outline-none"
            />
            {loading && (
              <div className="animate-spin text-cyan-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
            )}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <motion.button
                key={filter.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 ${
                  activeFilter === filter.id
                    ? getFilterColor(filter.color)
                    : 'bg-gray-800/50 text-gray-400 border-gray-600/50 hover:bg-gray-700/50 hover:text-gray-300'
                }`}
              >
                <span>{filter.icon}</span>
                <span>{filter.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
          {query.trim() ? (
            results.length > 0 ? (
              <div className="p-4">
                <p className="text-sm text-gray-400 mb-3">
                  {results.length} result{results.length !== 1 ? 's' : ''} found
                </p>
                <div className="space-y-2">
                  {results.map((result, index) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleResultClick(result)}
                      className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                        selectedIndex === index
                          ? 'bg-cyan-500/20 border border-cyan-500/30'
                          : 'bg-gray-800/30 hover:bg-gray-700/50 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`text-xl ${getResultTypeColor(result.type)}`}>
                          {result.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-white">{result.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${getFilterColor(filters.find(f => f.id === result.type)?.color || 'blue')}`}>
                              {result.type}
                            </span>
                          </div>
                          <p className="text-sm text-gray-400 mt-1">{result.description}</p>
                          {result.email && (
                            <p className="text-xs text-gray-500 mt-1">{result.email}</p>
                          )}
                          {result.price && (
                            <p className="text-sm text-green-400 mt-1">{result.price}</p>
                          )}
                          {result.status && (
                            <span className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${
                              result.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                              result.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {result.status}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-400">No results found for "{query}"</p>
                <p className="text-sm text-gray-500 mt-2">Try adjusting your search or filters</p>
              </div>
            )
          ) : (
            <div className="p-4">
              {recentSearches.length > 0 ? (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm text-gray-400">Recent Searches</p>
                    <button
                      onClick={clearRecentSearches}
                      className="text-xs text-gray-500 hover:text-gray-400 transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-2">
                    {recentSearches.map((search, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => setQuery(search.query)}
                        className="flex items-center space-x-3 p-2 rounded-lg bg-gray-800/30 hover:bg-gray-700/50 cursor-pointer transition-colors"
                      >
                        <div className="text-gray-400">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-white">{search.result}</p>
                          <p className="text-xs text-gray-500">"{search.query}"</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🔍</div>
                  <p className="text-gray-400">Start typing to search</p>
                  <p className="text-sm text-gray-500 mt-2">Search across pages, users, orders, and more</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700/50 bg-gray-800/30">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <kbd className="px-1.5 py-0.5 bg-gray-700 rounded text-xs">↑↓</kbd>
                <span>Navigate</span>
              </span>
              <span className="flex items-center space-x-1">
                <kbd className="px-1.5 py-0.5 bg-gray-700 rounded text-xs">Enter</kbd>
                <span>Select</span>
              </span>
              <span className="flex items-center space-x-1">
                <kbd className="px-1.5 py-0.5 bg-gray-700 rounded text-xs">Esc</kbd>
                <span>Close</span>
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GlobalSearch;