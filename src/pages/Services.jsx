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
  RocketLaunchIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  PlayIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
  HeartIcon,
  ShareIcon,
  TrophyIcon,
  ShieldCheckIcon,
  BoltIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ChatBubbleLeftRightIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  GlobeAltIcon,
  PaintBrushIcon,
  CloudIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid, HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { useDebounceSearch } from '../hooks/useDebounce';
import { useApp } from '../contexts/AppContext';
import { getServices } from '../firebase/firestore';
import ServiceOrderForm from '../components/Services/ServiceOrderForm';

const Services = () => {
  const { addNotification } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State management
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [orderFormOpen, setOrderFormOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [favorites, setFavorites] = useState(new Set());
  const [showFilters, setShowFilters] = useState(false);
  
  const servicesPerPage = 12;
  const debouncedSearchTerm = useDebounceSearch(searchTerm, 300);

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    priceRange: 'all',
    rating: 'all',
    sortBy: 'popular'
  });

  // Load services
  useEffect(() => {
    const loadServices = async () => {
      try {
        setServicesLoading(true);
        const fetchedServices = await getServices();
        
        // Mock data for development
        const mockServices = [
          {
            id: '1',
            title: 'Custom Web Development',
            description: 'Professional custom web development services using modern technologies like React, Node.js, and cloud deployment.',
            shortDescription: 'Modern web applications built to scale',
            category: 'Web Development',
            price: 2499,
            originalPrice: 3499,
            rating: 4.9,
            reviewCount: 156,
            duration: '2-4 weeks',
            tags: ['React', 'Node.js', 'MongoDB', 'AWS'],
            images: ['https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop'],
            features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Mobile First'],
            isPopular: true,
            discount: 29
          },
          {
            id: '2',
            title: 'Mobile App Development',
            description: 'Native and cross-platform mobile applications for iOS and Android with modern UI/UX design.',
            shortDescription: 'Native & cross-platform mobile apps',
            category: 'Mobile Development',
            price: 3999,
            originalPrice: 5499,
            rating: 4.8,
            reviewCount: 89,
            duration: '4-6 weeks',
            tags: ['React Native', 'Flutter', 'iOS', 'Android'],
            images: ['/api/placeholder/600/400'],
            features: ['Cross Platform', 'Native Performance', 'App Store Ready', 'Push Notifications'],
            isNew: true,
            discount: 27
          },
          {
            id: '3',
            title: 'Digital Marketing Strategy',
            description: 'Comprehensive digital marketing campaigns including SEO, social media, content marketing, and PPC advertising.',
            shortDescription: 'Complete digital marketing solutions',
            category: 'Digital Marketing',
            price: 1299,
            originalPrice: 1799,
            rating: 4.7,
            reviewCount: 234,
            duration: '1-2 weeks',
            tags: ['SEO', 'Social Media', 'PPC', 'Content Marketing'],
            images: ['/api/placeholder/600/400'],
            features: ['SEO Optimization', 'Social Media Management', 'Content Strategy', 'Analytics'],
            discount: 28
          },
          {
            id: '4',
            title: 'E-commerce Platform',
            description: 'Full-featured online stores with payment integration, inventory management, and analytics dashboard.',
            shortDescription: 'Complete e-commerce solutions',
            category: 'E-commerce',
            price: 1899,
            originalPrice: 2599,
            rating: 4.6,
            reviewCount: 94,
            duration: '3-4 weeks',
            tags: ['Shopify', 'WooCommerce', 'Payment Gateway', 'Analytics'],
            images: ['/api/placeholder/600/400'],
            features: ['Payment Integration', 'Inventory Management', 'Order Tracking', 'Admin Dashboard'],
            discount: 27
          },
          {
            id: '5',
            title: 'Brand Identity Design',
            description: 'Complete brand identity packages including logo design, color schemes, typography, and brand guidelines.',
            shortDescription: 'Professional brand identity design',
            category: 'Design',
            price: 699,
            originalPrice: 999,
            rating: 4.8,
            reviewCount: 203,
            duration: '1-2 weeks',
            tags: ['Logo Design', 'Brand Guidelines', 'Color Palette', 'Typography'],
            images: ['/api/placeholder/600/400'],
            features: ['Logo Design', 'Brand Guidelines', 'Business Cards', 'Social Media Kit'],
            discount: 30
          },
          {
            id: '6',
            title: 'Cloud Infrastructure Setup',
            description: 'Scalable cloud infrastructure setup and management for your applications with monitoring and security.',
            shortDescription: 'Scalable cloud infrastructure solutions',
            category: 'Cloud Services',
            price: 1599,
            originalPrice: 2199,
            rating: 4.5,
            reviewCount: 67,
            duration: '2-3 weeks',
            tags: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
            images: ['/api/placeholder/600/400'],
            features: ['Auto Scaling', 'Load Balancing', 'Security Setup', '24/7 Monitoring'],
            discount: 27
          },
          {
            id: '7',
            title: 'UI/UX Design Services',
            description: 'Modern and intuitive user interface and user experience design for web and mobile applications.',
            shortDescription: 'Modern UI/UX design solutions',
            category: 'Design',
            price: 1199,
            originalPrice: 1699,
            rating: 4.9,
            reviewCount: 178,
            duration: '2-3 weeks',
            tags: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
            images: ['/api/placeholder/600/400'],
            features: ['User Research', 'Wireframing', 'Prototyping', 'Design System'],
            isPopular: true,
            discount: 29
          },
          {
            id: '8',
            title: 'Data Analytics Dashboard',
            description: 'Custom analytics dashboards with real-time data visualization and business intelligence insights.',
            shortDescription: 'Custom analytics and BI solutions',
            category: 'Analytics',
            price: 2199,
            originalPrice: 2999,
            rating: 4.7,
            reviewCount: 112,
            duration: '3-5 weeks',
            tags: ['Power BI', 'Tableau', 'Python', 'SQL'],
            images: ['/api/placeholder/600/400'],
            features: ['Real-time Data', 'Custom Reports', 'Data Visualization', 'API Integration'],
            discount: 27
          }
        ];
        
        setServices(fetchedServices.length > 0 ? fetchedServices : mockServices);
      } catch (error) {
        console.error('Error loading services:', error);
        addNotification('Error loading services', 'error');
      } finally {
        setServicesLoading(false);
      }
    };

    loadServices();
  }, [addNotification]);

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

  const toggleFavorite = (serviceId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(serviceId)) {
        newFavorites.delete(serviceId);
        addNotification('Removed from favorites', 'info');
      } else {
        newFavorites.add(serviceId);
        addNotification('Added to favorites', 'success');
      }
      return newFavorites;
    });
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

  // Get category icon
  const getCategoryIcon = (category) => {
    const iconMap = {
      'Web Development': ComputerDesktopIcon,
      'Mobile Development': DevicePhoneMobileIcon,
      'Digital Marketing': ChartBarIcon,
      'E-commerce': ShoppingCartIcon,
      'Design': PaintBrushIcon,
      'Cloud Services': CloudIcon,
      'Analytics': ChartBarIcon
    };
    return iconMap[category] || CubeIcon;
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

  const stats = [
    { number: '500+', label: 'Projects Completed', icon: TrophyIcon },
    { number: '98%', label: 'Client Satisfaction', icon: StarIconSolid },
    { number: '24/7', label: 'Support Available', icon: ShieldCheckIcon },
    { number: '50+', label: 'Expert Team', icon: UserGroupIcon }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-8">
                <CubeIcon className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
                Premium Digital
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                  {" "}Services
                </span>
              </h1>
              <p className="text-xl md:text-2xl opacity-90 mb-10 leading-relaxed text-white">
                Transform your business with our comprehensive range of digital services. 
                From web development to digital marketing, we've got you covered.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-6 text-white/90">
                <div className="flex items-center space-x-2">
                  <SparklesIcon className="w-5 h-5 text-yellow-400" />
                  <span>Premium Quality</span>
                </div>
                <div className="flex items-center space-x-2">
                  <RocketLaunchIcon className="w-5 h-5 text-blue-400" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheckIcon className="w-5 h-5 text-green-400" />
                  <span>Expert Team</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-8 mb-12 shadow-xl border border-gray-100"
        >
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search services, categories, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-12 py-4 text-lg bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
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

          {/* Filter Toggle Button (Mobile) */}
          <div className="md:hidden mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-center px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200"
            >
              <FunnelIcon className="w-5 h-5 mr-2" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>

          {/* Filters */}
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${showFilters ? 'block' : 'hidden md:grid'}`}>
            {/* Category Filter */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide flex items-center">
                <FunnelIcon className="w-4 h-4 mr-2" />
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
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
              <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Price Range
              </label>
              <select
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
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
              <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Rating
              </label>
              <select
                value={filters.rating}
                onChange={(e) => handleFilterChange('rating', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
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
              <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
            <div className="text-gray-600">
              Showing <span className="font-semibold text-gray-800">{currentServices.length}</span> of{' '}
              <span className="font-semibold text-gray-800">{sortedServices.length}</span> services
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <CubeIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <FunnelIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Services Grid/List */}
        {servicesLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin h-12 w-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600">Loading services...</p>
            </div>
          </div>
        ) : currentServices.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <MagnifyingGlassIcon className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">No services found</h3>
            <p className="text-gray-600 mb-8">Try adjusting your search criteria or filters</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilters({ category: 'all', priceRange: 'all', rating: 'all', sortBy: 'popular' });
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            <AnimatePresence>
              {currentServices.map((service, index) => {
                const CategoryIcon = getCategoryIcon(service.category);
                const isFavorite = favorites.has(service.id);
                
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}
                  >
                    {/* Service Image */}
                    <div className={`relative ${viewMode === 'list' ? 'w-80 flex-shrink-0' : 'h-48'} overflow-hidden`}>
                      <img
                        src={service.images?.[0] || '/api/placeholder/600/400'}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-4 left-4 flex flex-col space-y-2">
                        {service.isPopular && (
                          <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                            <TrophyIcon className="w-3 h-3 mr-1" />
                            Popular
                          </span>
                        )}
                        {service.isNew && (
                          <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                            <SparklesIcon className="w-3 h-3 mr-1" />
                            New
                          </span>
                        )}
                        {service.discount && (
                          <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            {service.discount}% OFF
                          </span>
                        )}
                      </div>

                      {/* Favorite Button */}
                      <button
                        onClick={() => toggleFavorite(service.id)}
                        className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-200 group/fav"
                      >
                        {isFavorite ? (
                          <HeartIconSolid className="w-5 h-5 text-red-500" />
                        ) : (
                          <HeartIcon className="w-5 h-5 text-gray-600 group-hover/fav:text-red-500" />
                        )}
                      </button>

                      {/* Category Icon */}
                      <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <CategoryIcon className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>

                    {/* Service Content */}
                    <div className="p-6 flex-1">
                      {/* Category & Duration */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                          {service.category}
                        </span>
                        <div className="flex items-center text-gray-500 text-sm">
                          <ClockIcon className="w-4 h-4 mr-1" />
                          {service.duration}
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {viewMode === 'list' ? service.description : service.shortDescription}
                      </p>

                      {/* Features (List view only) */}
                      {viewMode === 'list' && service.features && (
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-2">
                            {service.features.slice(0, 4).map((feature, idx) => (
                              <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full flex items-center">
                                <CheckCircleIcon className="w-3 h-3 mr-1 text-green-500" />
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.tags?.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {tag}
                          </span>
                        ))}
                        {service.tags?.length > 3 && (
                          <span className="text-xs text-gray-500">+{service.tags.length - 3} more</span>
                        )}
                      </div>

                      {/* Rating & Reviews */}
                      <div className="flex items-center mb-4">
                        <div className="flex items-center space-x-1 mr-3">
                          {renderStars(service.rating)}
                        </div>
                        <span className="text-sm font-semibold text-gray-800">{service.rating}</span>
                        <span className="text-sm text-gray-500 ml-2">({service.reviewCount} reviews)</span>
                      </div>

                      {/* Price & CTA */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-gray-800">${service.price}</span>
                          {service.originalPrice && (
                            <span className="text-lg text-gray-500 line-through">${service.originalPrice}</span>
                          )}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleOrderService(service)}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg flex items-center"
                        >
                          Get Service
                          <ArrowRightIcon className="w-4 h-4 ml-2" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center mt-12 space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Service Order Form Modal */}
      <AnimatePresence>
        {orderFormOpen && selectedService && (
          <ServiceOrderForm
            service={selectedService}
            isOpen={orderFormOpen}
            onClose={handleCloseOrderForm}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Services;