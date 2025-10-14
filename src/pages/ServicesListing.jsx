import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import Button from '../components/Common/Button';
import Card from '../components/Common/Card';

const ServicesListing = () => {
  const { user } = useAuth();
  const { theme } = useApp();
  
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTags, setSelectedTags] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);

  // Mock data - Replace with Firebase data
  useEffect(() => {
    const loadServices = async () => {
      setLoading(true);
      
      // Simulate API call to Firebase
      setTimeout(() => {
        const mockServices = [
          {
            id: 1,
            title: 'Professional Website Development',
            description: 'Custom responsive websites built with modern technologies like React, Node.js, and MongoDB.',
            category: 'web_development',
            price: 1200,
            originalPrice: 1500,
            rating: 4.9,
            reviewCount: 127,
            orders: 89,
            deliveryTime: '7-14 days',
            seller: {
              name: 'John Smith',
              avatar: '👨‍💻',
              level: 'Level 2 Seller',
              rating: 4.8
            },
            images: ['🌐', '💻', '📱'],
            tags: ['React', 'Node.js', 'MongoDB', 'Responsive', 'SEO'],
            features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Mobile Friendly'],
            isPopular: true,
            isFeatured: true
          },
          {
            id: 2,
            title: 'Logo Design & Brand Identity',
            description: 'Professional logo design with complete brand identity package including business cards and letterheads.',
            category: 'design',
            price: 299,
            originalPrice: 399,
            rating: 4.8,
            reviewCount: 203,
            orders: 156,
            deliveryTime: '3-5 days',
            seller: {
              name: 'Sarah Johnson',
              avatar: '👩‍🎨',
              // level: 'Top Rated Seller',
              rating: 4.9
            },
            images: ['🎨', '🖌️', '✨'],
            tags: ['Logo', 'Branding', 'Photoshop', 'Illustrator', 'Print Ready'],
            features: ['Unlimited Revisions', 'Vector Files', 'Print Ready', 'Brand Guidelines'],
            isPopular: true,
            isFeatured: false
          },
          {
            id: 3,
            title: 'SEO & Digital Marketing',
            description: 'Complete SEO optimization and digital marketing strategy to boost your online presence.',
            category: 'marketing',
            price: 799,
            originalPrice: 999,
            rating: 4.7,
            reviewCount: 89,
            orders: 67,
            deliveryTime: '10-15 days',
            seller: {
              name: 'Mike Wilson',
              avatar: '👨‍💼',
              // level: 'Level 2 Seller',
              rating: 4.7
            },
            images: ['📈', '🎯', '📊'],
            tags: ['SEO', 'Google Ads', 'Analytics', 'Social Media', 'Content Marketing'],
            features: ['Keyword Research', 'On-page SEO', 'Link Building', 'Monthly Reports'],
            isPopular: false,
            isFeatured: true
          },
          {
            id: 4,
            title: 'Mobile App Development',
            description: 'Native and cross-platform mobile app development for iOS and Android.',
            category: 'mobile_development',
            price: 2500,
            originalPrice: 3000,
            rating: 4.9,
            reviewCount: 45,
            orders: 23,
            deliveryTime: '21-30 days',
            seller: {
              name: 'Alex Chen',
              avatar: '👨‍💻',
              // level: 'Top Rated Seller',
              rating: 4.9
            },
            images: ['📱', '⚡', '🚀'],
            tags: ['React Native', 'Flutter', 'iOS', 'Android', 'Firebase'],
            features: ['Cross Platform', 'Push Notifications', 'Offline Support', 'App Store Ready'],
            isPopular: true,
            isFeatured: true
          },
          {
            id: 5,
            title: 'Content Writing & Copywriting',
            description: 'Engaging content and persuasive copy for websites, blogs, and marketing materials.',
            category: 'writing',
            price: 149,
            originalPrice: 199,
            rating: 4.6,
            reviewCount: 312,
            orders: 234,
            deliveryTime: '2-3 days',
            seller: {
              name: 'Emma Davis',
              avatar: '👩‍✍️',
              // level: 'Level 1 Seller',
              rating: 4.6
            },
            images: ['✍️', '📝', '💡'],
            tags: ['Content Writing', 'Copywriting', 'SEO Writing', 'Blog Posts', 'Web Copy'],
            features: ['SEO Optimized', 'Plagiarism Free', 'Fast Delivery', 'Unlimited Revisions'],
            isPopular: false,
            isFeatured: false
          },
          {
            id: 6,
            title: 'E-commerce Store Setup',
            description: 'Complete e-commerce store setup with payment integration and inventory management.',
            category: 'web_development',
            price: 899,
            originalPrice: 1199,
            rating: 4.8,
            reviewCount: 76,
            orders: 45,
            deliveryTime: '7-10 days',
            seller: {
              name: 'David Brown',
              avatar: '👨‍💻',
              level: 'Level 2 Seller',
              rating: 4.8
            },
            images: ['🛒', '💳', '📦'],
            tags: ['Shopify', 'WooCommerce', 'Payment Gateway', 'Inventory', 'Analytics'],
            features: ['Payment Integration', 'Inventory Management', 'Order Tracking', 'Mobile Responsive'],
            isPopular: true,
            isFeatured: false
          }
        ];
        
        setServices(mockServices);
        setFilteredServices(mockServices);
        setLoading(false);
      }, 1000);
    };

    loadServices();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = services;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(service =>
        service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(service => service.category === selectedCategory);
    }

    // Tags filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(service =>
        selectedTags.every(tag => service.tags.includes(tag))
      );
    }

    // Price range filter
    filtered = filtered.filter(service =>
      service.price >= priceRange[0] && service.price <= priceRange[1]
    );

    // Sort
    switch (sortBy) {
      case 'popularity':
        filtered.sort((a, b) => b.orders - a.orders);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price_low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    setFilteredServices(filtered);
    setCurrentPage(1);
  }, [services, searchTerm, selectedCategory, selectedTags, priceRange, sortBy]);

  const categories = [
    { id: 'all', label: 'All Categories', icon: '🔍' },
    { id: 'web_development', label: 'Web Development', icon: '🌐' },
    { id: 'design', label: 'Design & Graphics', icon: '🎨' },
    { id: 'marketing', label: 'Digital Marketing', icon: '📈' },
    { id: 'mobile_development', label: 'Mobile Development', icon: '📱' },
    { id: 'writing', label: 'Writing & Content', icon: '✍️' }
  ];

  const allTags = [...new Set(services.flatMap(service => service.tags))];

  const sortOptions = [
    { id: 'popularity', label: 'Most Popular' },
    { id: 'rating', label: 'Highest Rated' },
    { id: 'price_low', label: 'Price: Low to High' },
    { id: 'price_high', label: 'Price: High to Low' },
    { id: 'newest', label: 'Newest First' }
  ];

  // Pagination
  const totalPages = Math.ceil(filteredServices.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentServices = filteredServices.slice(startIndex, endIndex);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Professional Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
            >
              Discover top-quality services from verified professionals. Get your projects done with confidence.
            </motion.p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-80 space-y-6">
            {/* Search */}
            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Search Services</h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </Card>

            {/* Categories */}
            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span className="text-lg">{category.icon}</span>
                    <span className="text-sm font-medium">{category.label}</span>
                  </button>
                ))}
              </div>
            </Card>

            {/* Price Range */}
            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Price Range</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <span className="text-gray-500 dark:text-gray-400">to</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 5000])}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  ${priceRange[0]} - ${priceRange[1]}
                </div>
              </div>
            </Card>

            {/* Tags */}
            <Card>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {allTags.slice(0, 15).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      if (selectedTags.includes(tag)) {
                        setSelectedTags(selectedTags.filter(t => t !== tag));
                      } else {
                        setSelectedTags([...selectedTags, tag]);
                      }
                    }}
                    className={`px-3 py-1 text-sm rounded-full transition-all duration-200 ${
                      selectedTags.includes(tag)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <p className="text-gray-600 dark:text-gray-400">
                  {filteredServices.length} services found
                </p>
                
                {/* View Mode Toggle */}
                <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-all duration-200 ${
                      viewMode === 'grid'
                        ? 'bg-white dark:bg-gray-600 text-blue-600 shadow-sm'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all duration-200 ${
                      viewMode === 'list'
                        ? 'bg-white dark:bg-gray-600 text-blue-600 shadow-sm'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Services Grid/List */}
            <AnimatePresence>
              {currentServices.length > 0 ? (
                <div className={viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
                  : 'space-y-6'
                }>
                  {currentServices.map((service, index) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: viewMode === 'grid' ? 1.02 : 1.01 }}
                      className="group"
                    >
                      <Card className={`h-full hover:shadow-xl transition-all duration-300 ${
                        viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''
                      }`}>
                        {/* Service Image/Icon */}
                        <div className={`relative ${
                          viewMode === 'list' ? 'sm:w-48 sm:flex-shrink-0' : ''
                        }`}>
                          <div className={`bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-4xl font-bold ${
                            viewMode === 'list' ? 'h-32 sm:h-full' : 'h-48'
                          }`}>
                            {service.images[0]}
                          </div>
                          
                          {/* Badges */}
                          <div className="absolute top-3 left-3 flex flex-col space-y-2">
                            {service.isFeatured && (
                              <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                Featured
                              </span>
                            )}
                            {service.isPopular && (
                              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                Popular
                              </span>
                            )}
                          </div>

                          {/* Discount Badge */}
                          {service.originalPrice > service.price && (
                            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                              -{Math.round(((service.originalPrice - service.price) / service.originalPrice) * 100)}%
                            </div>
                          )}
                        </div>

                        {/* Service Content */}
                        <div className={`p-6 flex-1 ${viewMode === 'list' ? 'flex flex-col justify-between' : ''}`}>
                          {/* Seller Info */}
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                              {service.seller.avatar}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {service.seller.name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {service.seller.level}
                              </p>
                            </div>
                          </div>

                          {/* Service Title & Description */}
                          <div className="mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                              {service.description}
                            </p>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1 mb-4">
                            {service.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 text-xs rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                            {service.tags.length > 3 && (
                              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                                +{service.tags.length - 3}
                              </span>
                            )}
                          </div>

                          {/* Rating & Reviews */}
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="flex items-center space-x-1">
                              {renderStars(service.rating)}
                              <span className="text-sm font-medium text-gray-900 dark:text-white ml-1">
                                {service.rating}
                              </span>
                            </div>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              ({service.reviewCount} reviews)
                            </span>
                          </div>

                          {/* Features */}
                          <div className="mb-4">
                            <ul className="space-y-1">
                              {service.features.slice(0, 2).map((feature) => (
                                <li key={feature} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                  <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Price & Action */}
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                                  ${service.price}
                                </span>
                                {service.originalPrice > service.price && (
                                  <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                                    ${service.originalPrice}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {service.deliveryTime}
                              </p>
                            </div>
                            
                            <Link to={`/service/${service.id}`}>
                              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-6 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105">
                                View Details
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    No services found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Try adjusting your filters or search terms
                  </p>
                  <Button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                      setSelectedTags([]);
                      setPriceRange([0, 5000]);
                    }}
                    className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </AnimatePresence>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2 mt-8">
                <Button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </Button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-lg ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {page}
                  </Button>
                ))}
                
                <Button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesListing;