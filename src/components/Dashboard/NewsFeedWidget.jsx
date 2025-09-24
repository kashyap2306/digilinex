import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NewsFeedWidget = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedNews, setExpandedNews] = useState(null);

  // Mock news data
  const mockNewsData = [
    {
      id: 1,
      title: 'Bitcoin Reaches New All-Time High',
      summary: 'Bitcoin surpasses $45,000 mark amid institutional adoption and positive market sentiment.',
      content: 'Bitcoin has reached a new all-time high of $45,000, driven by increased institutional adoption and growing mainstream acceptance. Major companies continue to add Bitcoin to their treasury reserves, while regulatory clarity improves globally.',
      category: 'crypto',
      source: 'CryptoNews',
      timestamp: '2 hours ago',
      image: '🚀',
      readTime: '3 min read',
      tags: ['Bitcoin', 'ATH', 'Institutional'],
      priority: 'high'
    },
    {
      id: 2,
      title: 'New DeFi Protocol Launches with $100M TVL',
      summary: 'Revolutionary DeFi protocol achieves $100M total value locked within first week of launch.',
      content: 'A new decentralized finance protocol has successfully launched with over $100 million in total value locked (TVL) within its first week. The protocol offers innovative yield farming opportunities and cross-chain compatibility.',
      category: 'defi',
      source: 'DeFi Pulse',
      timestamp: '4 hours ago',
      image: '💎',
      readTime: '5 min read',
      tags: ['DeFi', 'TVL', 'Yield Farming'],
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Major Exchange Adds Support for 50 New Tokens',
      summary: 'Leading cryptocurrency exchange expands trading pairs with 50 new token listings.',
      content: 'One of the world\'s largest cryptocurrency exchanges has announced the addition of 50 new tokens to its platform, including several promising altcoins and DeFi tokens. This expansion aims to provide users with more trading opportunities.',
      category: 'exchange',
      source: 'Exchange Weekly',
      timestamp: '6 hours ago',
      image: '📈',
      readTime: '2 min read',
      tags: ['Exchange', 'Listings', 'Altcoins'],
      priority: 'low'
    },
    {
      id: 4,
      title: 'NFT Marketplace Sees Record Trading Volume',
      summary: 'Popular NFT marketplace reports highest daily trading volume in platform history.',
      content: 'The leading NFT marketplace has recorded its highest daily trading volume ever, with over $50 million in transactions. This surge is attributed to several high-profile NFT drops and increased collector activity.',
      category: 'nft',
      source: 'NFT Today',
      timestamp: '8 hours ago',
      image: '🎨',
      readTime: '4 min read',
      tags: ['NFT', 'Trading Volume', 'Marketplace'],
      priority: 'medium'
    },
    {
      id: 5,
      title: 'Blockchain Gaming Sector Grows 200%',
      summary: 'Play-to-earn games drive massive growth in blockchain gaming ecosystem.',
      content: 'The blockchain gaming sector has experienced unprecedented growth of 200% year-over-year, primarily driven by the popularity of play-to-earn games and NFT integration in gaming platforms.',
      category: 'gaming',
      source: 'GameFi News',
      timestamp: '12 hours ago',
      image: '🎮',
      readTime: '6 min read',
      tags: ['Gaming', 'P2E', 'Growth'],
      priority: 'high'
    },
    {
      id: 6,
      title: 'Central Bank Digital Currency Pilot Program',
      summary: 'Major central bank announces pilot program for digital currency implementation.',
      content: 'A major central bank has announced the launch of a pilot program for its Central Bank Digital Currency (CBDC), marking a significant step towards mainstream digital currency adoption.',
      category: 'cbdc',
      source: 'Central Bank News',
      timestamp: '1 day ago',
      image: '🏦',
      readTime: '7 min read',
      tags: ['CBDC', 'Central Bank', 'Digital Currency'],
      priority: 'high'
    }
  ];

  const categories = [
    { id: 'all', name: 'All News', icon: '📰' },
    { id: 'crypto', name: 'Crypto', icon: '₿' },
    { id: 'defi', name: 'DeFi', icon: '💎' },
    { id: 'nft', name: 'NFT', icon: '🎨' },
    { id: 'gaming', name: 'Gaming', icon: '🎮' },
    { id: 'exchange', name: 'Exchange', icon: '📈' },
    { id: 'cbdc', name: 'CBDC', icon: '🏦' }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchNews = async () => {
      try {
        setLoading(true);
        // In a real app, you would call a news API here
        await new Promise(resolve => setTimeout(resolve, 1000));
        setNews(mockNewsData);
      } catch (error) {
        console.error('Failed to fetch news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
    
    // Update news every 5 minutes
    const interval = setInterval(fetchNews, 300000);
    return () => clearInterval(interval);
  }, []);

  const filteredNews = selectedCategory === 'all' 
    ? news 
    : news.filter(item => item.category === selectedCategory);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-red-500/50 bg-red-500/10';
      case 'medium': return 'border-yellow-500/50 bg-yellow-500/10';
      case 'low': return 'border-green-500/50 bg-green-500/10';
      default: return 'border-gray-500/50 bg-gray-500/10';
    }
  };

  const getPriorityDot = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-400';
      case 'medium': return 'bg-yellow-400';
      case 'low': return 'bg-green-400';
      default: return 'bg-gray-400';
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 h-full"
      >
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-1/2 mb-4"></div>
          <div className="flex space-x-2 mb-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-8 bg-gray-700 rounded-full w-16"></div>
            ))}
          </div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="mb-4 p-4 bg-gray-800/50 rounded-lg">
              <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-700 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-700 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.01 }}
      className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 h-full hover:shadow-lg hover:shadow-gray-500/10 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Latest News</h3>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">Live</span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex space-x-2 mb-4 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
              selectedCategory === category.id
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-gray-300'
            }`}
          >
            <span>{category.icon}</span>
            <span>{category.name}</span>
          </motion.button>
        ))}
      </div>

      {/* News List */}
      <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
        <AnimatePresence>
          {filteredNews.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md ${getPriorityColor(item.priority)}`}
              onClick={() => setExpandedNews(expandedNews === item.id ? null : item.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className={`w-2 h-2 rounded-full ${getPriorityDot(item.priority)}`}></div>
                    <span className="text-lg">{item.image}</span>
                    <span className="text-xs text-gray-400">{item.source}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-400">{item.timestamp}</span>
                  </div>
                  
                  <h4 className="text-sm font-semibold text-white mb-1 line-clamp-2">
                    {item.title}
                  </h4>
                  
                  <p className="text-xs text-gray-400 mb-2 line-clamp-2">
                    {item.summary}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-gray-700/50 text-gray-300 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">{item.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedNews === item.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3 pt-3 border-t border-gray-700/50"
                  >
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {item.content}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-gray-700/50 text-gray-300 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-gray-700/50">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>Showing {filteredNews.length} articles</span>
          <span>Updated every 5 minutes</span>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsFeedWidget;