import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  StarIcon,
  ClockIcon,
  TagIcon,
  ShoppingCartIcon,
  EyeIcon,
  SparklesIcon,
  CubeIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { useDebounceSearch } from '../hooks/useDebounce';
import { useApp } from '../contexts/AppContext';
import { getServices } from '../firebase/firestore';
import ServiceOrderForm from '../components/Services/ServiceOrderForm';

const Services = () => {
  const { theme } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State management
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [searchLoading, setSearchLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [orderFormOpen, setOrderFormOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    priceRange: 'all',
    rating: 'all',
    sortBy: 'popular'
  });

  const servicesPerPage = 9;

  // Debounced search
  const debouncedSearchTerm = useDebounceSearch(searchTerm, 500);

  // Load services
  useEffect(() => {
    const loadServices = async () => {
      setServicesLoading(true);
      try {
        const servicesData = await getServices();
        setServices(servicesData);
      } catch (error) {
        console.error('Error loading services:', error);
        // Mock data for development
        setServices([
          {
            id: '1',
            title: 'Professional Website Development',
            description: 'Custom responsive websites built with modern technologies. Perfect for businesses looking to establish a strong online presence.',
            shortDescription: 'Custom responsive websites with modern design',
            category: 'Web Development',
            price: 1299,
            originalPrice: 1599,
            rating: 4.8,
            reviewCount: 127,
            duration: '2-3 weeks',
            featured: true,
            tags: ['React', 'Node.js', 'Responsive', 'SEO'],
            images: ['/api/placeholder/400/250']
          },
          {
            id: '2',
            title: 'Mobile App Development',
            description: 'Native and cross-platform mobile applications for iOS and Android. Built with cutting-edge technologies for optimal performance.',
            shortDescription: 'Native iOS and Android mobile applications',
            category: 'Mobile Development',
            price: 2499,
            originalPrice: 2999,
            rating: 4.9,
            reviewCount: 89,
            duration: '4-6 weeks',
            featured: true,
            tags: ['React Native', 'Flutter', 'iOS', 'Android'],
            images: ['/api/placeholder/400/250']
          },
          {
            id: '3',
            title: 'Digital Marketing Strategy',
            description: 'Comprehensive digital marketing campaigns to boost your online presence and drive conversions.',
            shortDescription: 'Complete digital marketing solutions',
            category: 'Marketing',
            price: 899,
            rating: 4.7,
            reviewCount: 156,
            duration: '1-2 weeks',
            tags: ['SEO', 'Social Media', 'PPC', 'Analytics'],
            images: ['/api/placeholder/400/250']
          },
          {
            id: '4',
            title: 'E-commerce Platform',
            description: 'Full-featured online stores with payment integration, inventory management, and analytics.',
            shortDescription: 'Complete e-commerce solutions',
            category: 'E-commerce',
            price: 1899,
            rating: 4.6,
            reviewCount: 94,
            duration: '3-4 weeks',
            tags: ['Shopify', 'WooCommerce', 'Payment Gateway', 'Analytics'],
            images: ['/api/placeholder/400/250']
          },
          {
            id: '5',
            title: 'Brand Identity Design',
            description: 'Complete brand identity packages including logo design, color schemes, and brand guidelines.',
            shortDescription: 'Professional brand identity design',
            category: 'Design',
            price: 699,
            rating: 4.8,
            reviewCount: 203,
            duration: '1-2 weeks',
            tags: ['Logo Design', 'Brand Guidelines', 'Color Palette', 'Typography'],
            images: ['/api/placeholder/400/250']
          },
          {
            id: '6',
            title: 'Cloud Infrastructure Setup',
            description: 'Scalable cloud infrastructure setup and management for your applications and data.',
            shortDescription: 'Scalable cloud infrastructure solutions',
            category: 'Cloud Services',
            price: 1599,
            rating: 4.5,
            reviewCount: 67,
            duration: '2-3 weeks',
            tags: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
            images: ['/api/placeholder/400/250']
          }
        ]);
      } finally {
        setServicesLoading(false);
      }
    };

    loadServices();
  }, []);

  // Search effect
  useEffect(() => {
    if (debouncedSearchTerm !== searchTerm) {
      setSearchLoading(true);
    }
    
    const timer = setTimeout(() => {
      setSearchLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [debouncedSearchTerm, searchTerm]);

  // Filter and sort services
  const filteredServices = services.filter(service => {
    const matchesSearch = !debouncedSearchTerm || 
      service.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      service.category.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
      service.tags?.some(tag => tag.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));

    const matchesCategory = filters.category === 'all' || service.category === filters.category;
    
    const matchesPrice = filters.priceRange === 'all' || (() => {
      const price = service.price;
      switch (filters.priceRange) {
        case '0-500': return price <= 500;
        case '500-1000': return price > 500 && price <= 1000;
        case '1000-2000': return price > 1000 && price <= 2000;
        case '2000': return price > 2000;
        default: return true;
      }
    })();
    
    const matchesRating = filters.rating === 'all' || service.rating >= parseFloat(filters.rating);
    
    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  // Sort services
  const sortedServices = [...filteredServices].sort((a, b) => {
    switch (filters.sortBy) {
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      case 'popular':
      default:
        return (b.reviewCount || 0) - (a.reviewCount || 0);
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedServices.length / servicesPerPage);
  const startIndex = (currentPage - 1) * servicesPerPage;
  const currentServices = sortedServices.slice(startIndex, startIndex + servicesPerPage);

  // Handlers
  const handleOrderService = (service) => {
    setSelectedService(service);
    setOrderFormOpen(true);
  };

  const handleCloseOrderForm = () => {
    setOrderFormOpen(false);
    setSelectedService(null);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render stars
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index}>
        {index < Math.floor(rating) ? (
          <StarIconSolid className="w-4 h-4 text-yellow-400" />
        ) : (
          <StarIcon className="w-4 h-4 text-gray-400" />
        )}
      </span>
    ));
  };

  // Get unique categories from services
  const categories = ['all', ...new Set(services.map(service => service.category))];
  
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-500', label: 'Under $500' },
    { value: '500-1000', label: '$500 - $1000' },
    { value: '1000-2000', label: '$1000 - $2000' },
    { value: '2000', label: 'Over $2000' }
  ];
  
  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '4.5', label: '4.5+ Stars' },
    { value: '4.0', label: '4.0+ Stars' },
    { value: '3.5', label: '3.5+ Stars' }
  ];
  
  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25">
              <CubeIcon className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
            Discover our comprehensive range of digital services designed to accelerate your business growth and transform your digital presence
          </p>
          
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <SparklesIcon className="w-5 h-5 text-yellow-400" />
            <span>Premium Quality</span>
            <span>•</span>
            <RocketLaunchIcon className="w-5 h-5 text-blue-400" />
            <span>Fast Delivery</span>
            <span>•</span>
            <StarIconSolid className="w-5 h-5 text-green-400" />
            <span>Expert Team</span>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-8 mb-12 border border-gray-700/50 shadow-xl"
        >
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search services, categories, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-12 py-4 text-lg bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-lg"
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-6 w-6 text-gray-400" />
              </div>
              {searchLoading && (
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                  <div className="animate-spin h-6 w-6 border-3 border-blue-500 border-t-transparent rounded-full"></div>
                </div>
              )}
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category Filter */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center">
                <FunnelIcon className="w-4 h-4 mr-2" />
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wide">
                Price Range
              </label>
              <select
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
              >
                {priceRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wide">
                Rating
              </label>
              <select
                value={filters.rating}
                onChange={(e) => handleFilterChange('rating', e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
              >
                {ratingOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wide">
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Clear Filters Button */}
          <div className="mt-6 text-center">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  category: 'all',
                  priceRange: 'all',
                  rating: 'all',
                  sortBy: 'popular'
                });
                setCurrentPage(1);
              }}
              className="px-8 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Clear All Filters
            </motion.button>
          </div>
        </motion.div>

        {/* Results Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-8 space-y-4 lg:space-y-0"
        >
          <p className="text-lg text-gray-300">
            Showing <span className="font-semibold text-blue-400">{currentServices.length}</span> of{' '}
            <span className="font-semibold text-blue-400">{sortedServices.length}</span> services
            {searchTerm && (
              <span className="ml-2">
                for "<span className="font-semibold text-purple-400">{searchTerm}</span>"
              </span>
            )}
          </p>
          
          {/* Quick Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.slice(0, 4).map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleFilterChange('category', category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  filters.category === category
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-600/50'
                }`}
              >
                {category === 'all' ? 'All' : category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Services Grid */}
        {servicesLoading || searchLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-800/50 h-64 rounded-2xl mb-4"></div>
                <div className="bg-gray-800/50 h-6 rounded mb-3"></div>
                <div className="bg-gray-800/50 h-4 rounded w-3/4 mb-3"></div>
                <div className="bg-gray-800/50 h-4 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : currentServices.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <MagnifyingGlassIcon className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-white">
              No services found
            </h3>
            <p className="text-xl text-gray-400 mb-8 max-w-md mx-auto">
              Try adjusting your search criteria or filters to find what you're looking for
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  category: 'all',
                  priceRange: 'all',
                  rating: 'all',
                  sortBy: 'popular'
                });
                setCurrentPage(1);
              }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
            >
              Clear All Filters
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 relative"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.images?.[0] || '/api/placeholder/400/250'}
                    alt={service.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Service Category Badge */}
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-xl text-sm font-semibold shadow-lg">
                    {service.category}
                  </div>
                  
                  {/* Featured Badge */}
                  {service.featured && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-3 py-1 rounded-xl text-sm font-semibold shadow-lg shadow-yellow-500/25">
                      <SparklesIcon className="w-4 h-4 inline mr-1" />
                      Featured
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-purple-600/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h4 className="text-lg font-bold mb-2">Quick Preview</h4>
                      <p className="text-sm opacity-90 px-4">
                        {service.shortDescription || service.description?.substring(0, 100) + '...'}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300 line-clamp-2">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Tags */}
                  {service.tags && service.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {service.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-gray-800/50 text-gray-300 text-xs rounded-lg border border-gray-600/50 flex items-center"
                        >
                          <TagIcon className="w-3 h-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                      {service.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-800/50 text-gray-300 text-xs rounded-lg border border-gray-600/50">
                          +{service.tags.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                  
                  {/* Rating and Reviews */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        {renderStars(service.rating || 0)}
                      </div>
                      <span className="text-sm text-gray-400">
                        ({service.reviewCount || 0} reviews)
                      </span>
                    </div>
                    
                    {/* Duration */}
                    {service.duration && (
                      <span className="text-sm text-gray-400 bg-gray-800/50 px-2 py-1 rounded-lg flex items-center border border-gray-600/50">
                        <ClockIcon className="w-3 h-3 mr-1" />
                        {service.duration}
                      </span>
                    )}
                  </div>
                  
                  {/* Price and Action */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-blue-400">
                        ${service.price}
                      </span>
                      {service.originalPrice && service.originalPrice > service.price && (
                        <span className="text-lg text-gray-500 line-through">
                          ${service.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(34, 197, 94, 0.4)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleOrderService(service)}
                        className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 flex items-center text-sm"
                      >
                        <ShoppingCartIcon className="w-4 h-4 mr-1" />
                        Buy Now
                      </motion.button>
                      <Link to={`/services/${service.id}`}>
                        <motion.button
                          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center text-sm"
                        >
                          <EyeIcon className="w-4 h-4 mr-1" />
                          Details
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center items-center space-x-2 mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-800/50 text-white rounded-xl border border-gray-600/50 hover:bg-gray-700/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = i + 1;
              const isCurrentPage = page === currentPage;
              
              return (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePageChange(page)}
                  className={`px-4 py-2 rounded-xl transition-all duration-300 ${
                    isCurrentPage 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25' 
                      : 'bg-gray-800/50 text-white border border-gray-600/50 hover:bg-gray-700/50'
                  }`}
                >
                  {page}
                </motion.button>
              );
            })}
            
            {totalPages > 5 && currentPage < totalPages - 2 && (
              <>
                <span className="px-2 text-gray-500">...</span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePageChange(totalPages)}
                  className="px-4 py-2 bg-gray-800/50 text-white rounded-xl border border-gray-600/50 hover:bg-gray-700/50 transition-all duration-300"
                >
                  {totalPages}
                </motion.button>
              </>
            )}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-800/50 text-white rounded-xl border border-gray-600/50 hover:bg-gray-700/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center bg-gradient-to-r from-blue-600/90 to-purple-600/90 backdrop-blur-xl rounded-2xl p-12 text-white border border-blue-500/20 shadow-xl"
        >
          <h2 className="text-4xl font-bold mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            We offer custom solutions tailored to your specific needs. Get in touch with our team to discuss your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 255, 255, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-xl shadow-xl transition-all duration-300"
              >
                Contact Us
              </motion.button>
            </Link>
            <Link to="/custom-quote">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 255, 255, 0.2)' }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                Get Custom Quote
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Service Order Form Modal */}
      <ServiceOrderForm
        isOpen={orderFormOpen}
        onClose={handleCloseOrderForm}
        service={selectedService}
      />
    </div>
  );
};

export default Services;