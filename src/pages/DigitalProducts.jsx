import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import Button from '../components/Common/Button';
import Card from '../components/Common/Card';

const DigitalProducts = () => {
  const { user } = useAuth();
  const { theme } = useApp();
  
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTags, setSelectedTags] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);
  const [previewModal, setPreviewModal] = useState(null);

  // Mock data - Replace with Firebase data
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      
      // Simulate API call to Firebase
      setTimeout(() => {
        const mockProducts = [
          {
            id: 1,
            title: 'Business Plan Template',
            description: 'Comprehensive business plan template with financial projections, market analysis, and executive summary.',
            category: 'templates',
            price: 49.99,
            originalPrice: 79.99,
            rating: 4.8,
            reviewCount: 156,
            downloads: 1247,
            fileSize: '2.5 MB',
            fileType: 'PDF + DOCX',
            lastUpdated: '2024-01-15',
            seller: {
              name: 'Business Pro',
              avatar: '👔',
              level: 'Top Rated Seller',
              rating: 4.9
            },
            images: ['📋', '📊', '💼'],
            preview: 'https://example.com/preview/business-plan.pdf',
            tags: ['Business', 'Template', 'Planning', 'Finance', 'Startup'],
            features: ['30+ Pages', 'Editable Format', 'Financial Models', 'Market Research'],
            isPopular: true,
            isFeatured: true,
            isNew: false
          },
          {
            id: 2,
            title: 'Social Media Kit Bundle',
            description: 'Complete social media design kit with Instagram posts, stories, Facebook covers, and Twitter headers.',
            category: 'design',
            price: 29.99,
            originalPrice: 49.99,
            rating: 4.9,
            reviewCount: 289,
            downloads: 2156,
            fileSize: '45 MB',
            fileType: 'PSD + AI + PNG',
            lastUpdated: '2024-01-20',
            seller: {
              name: 'Design Studio',
              avatar: '🎨',
              level: 'Level 2 Seller',
              rating: 4.8
            },
            images: ['📱', '🎨', '✨'],
            preview: 'https://example.com/preview/social-media-kit.jpg',
            tags: ['Social Media', 'Design', 'Instagram', 'Facebook', 'Templates'],
            features: ['50+ Templates', 'Multiple Formats', 'Easy to Edit', 'Commercial License'],
            isPopular: true,
            isFeatured: false,
            isNew: true
          },
          {
            id: 3,
            title: 'E-commerce Website Template',
            description: 'Modern, responsive e-commerce website template built with HTML, CSS, and JavaScript.',
            category: 'web_templates',
            price: 89.99,
            originalPrice: 129.99,
            rating: 4.7,
            reviewCount: 98,
            downloads: 567,
            fileSize: '12 MB',
            fileType: 'HTML + CSS + JS',
            lastUpdated: '2024-01-18',
            seller: {
              name: 'Web Masters',
              avatar: '💻',
              level: 'Level 2 Seller',
              rating: 4.7
            },
            images: ['🛒', '💻', '📱'],
            preview: 'https://example.com/preview/ecommerce-template.html',
            tags: ['E-commerce', 'Website', 'Template', 'Responsive', 'Bootstrap'],
            features: ['Responsive Design', 'Shopping Cart', 'Payment Integration', 'Admin Panel'],
            isPopular: false,
            isFeatured: true,
            isNew: false
          },
          {
            id: 4,
            title: 'Digital Marketing Course',
            description: 'Complete digital marketing course with video tutorials, worksheets, and case studies.',
            category: 'courses',
            price: 199.99,
            originalPrice: 299.99,
            rating: 4.9,
            reviewCount: 445,
            downloads: 1890,
            fileSize: '2.1 GB',
            fileType: 'MP4 + PDF',
            lastUpdated: '2024-01-10',
            seller: {
              name: 'Marketing Guru',
              avatar: '📈',
              level: 'Top Rated Seller',
              rating: 4.9
            },
            images: ['📚', '📈', '🎯'],
            preview: 'https://example.com/preview/marketing-course.mp4',
            tags: ['Marketing', 'Course', 'SEO', 'Social Media', 'Analytics'],
            features: ['10+ Hours Video', 'Downloadable Resources', 'Certificate', 'Lifetime Access'],
            isPopular: true,
            isFeatured: true,
            isNew: false
          },
          {
            id: 5,
            title: 'Logo Design Pack',
            description: 'Collection of 100+ premium logo designs in various categories and styles.',
            category: 'design',
            price: 39.99,
            originalPrice: 59.99,
            rating: 4.6,
            reviewCount: 234,
            downloads: 1456,
            fileSize: '85 MB',
            fileType: 'AI + EPS + PNG',
            lastUpdated: '2024-01-12',
            seller: {
              name: 'Logo Expert',
              avatar: '🎨',
              level: 'Level 1 Seller',
              rating: 4.6
            },
            images: ['🏷️', '🎨', '✨'],
            preview: 'https://example.com/preview/logo-pack.jpg',
            tags: ['Logo', 'Design', 'Branding', 'Vector', 'Business'],
            features: ['100+ Logos', 'Vector Format', 'Multiple Styles', 'Commercial Use'],
            isPopular: false,
            isFeatured: false,
            isNew: true
          },
          {
            id: 6,
            title: 'Mobile App UI Kit',
            description: 'Modern mobile app UI kit with 50+ screens for iOS and Android applications.',
            category: 'ui_kits',
            price: 79.99,
            originalPrice: 119.99,
            rating: 4.8,
            reviewCount: 167,
            downloads: 892,
            fileSize: '125 MB',
            fileType: 'Sketch + Figma + XD',
            lastUpdated: '2024-01-16',
            seller: {
              name: 'UI Designer',
              avatar: '📱',
              level: 'Level 2 Seller',
              rating: 4.8
            },
            images: ['📱', '🎨', '⚡'],
            preview: 'https://example.com/preview/mobile-ui-kit.jpg',
            tags: ['UI Kit', 'Mobile', 'App Design', 'iOS', 'Android'],
            features: ['50+ Screens', 'Multiple Formats', 'Dark/Light Mode', 'Component Library'],
            isPopular: true,
            isFeatured: false,
            isNew: false
          }
        ];
        
        setProducts(mockProducts);
        setFilteredProducts(mockProducts);
        setLoading(false);
      }, 1000);
    };

    loadProducts();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = products;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Tags filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(product =>
        selectedTags.every(tag => product.tags.includes(tag))
      );
    }

    // Price range filter
    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort
    switch (sortBy) {
      case 'popularity':
        filtered.sort((a, b) => b.downloads - a.downloads);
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
        filtered.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [products, searchTerm, selectedCategory, selectedTags, priceRange, sortBy]);

  const categories = [
    { id: 'all', label: 'All Products', icon: '📦' },
    { id: 'templates', label: 'Templates', icon: '📋' },
    { id: 'design', label: 'Design Assets', icon: '🎨' },
    { id: 'web_templates', label: 'Web Templates', icon: '🌐' },
    { id: 'courses', label: 'Courses', icon: '📚' },
    { id: 'ui_kits', label: 'UI Kits', icon: '📱' }
  ];

  const allTags = [...new Set(products.flatMap(product => product.tags))];

  const sortOptions = [
    { id: 'popularity', label: 'Most Downloaded' },
    { id: 'rating', label: 'Highest Rated' },
    { id: 'price_low', label: 'Price: Low to High' },
    { id: 'price_high', label: 'Price: High to Low' },
    { id: 'newest', label: 'Recently Updated' }
  ];

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  const handlePreview = (product) => {
    setPreviewModal(product);
  };

  const handleDownload = (product) => {
    // Simulate download - Replace with actual Firebase download logic
    console.log('Downloading:', product.title);
    // In real implementation, this would:
    // 1. Check if user has purchased the product
    // 2. Generate secure download link
    // 3. Track download analytics
    // 4. Update user's purchased products
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading digital products...</p>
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
              Digital Products
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
            >
              Download premium digital products, templates, and resources to boost your business.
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
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Search Products</h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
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
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 500])}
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
                  {filteredProducts.length} products found
                </p>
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

            {/* Products Grid */}
            <AnimatePresence>
              {currentProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {currentProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="group"
                    >
                      <Card className="h-full hover:shadow-xl transition-all duration-300 overflow-hidden">
                        {/* Product Image/Icon */}
                        <div className="relative">
                          <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
                            {product.images[0]}
                          </div>
                          
                          {/* Badges */}
                          <div className="absolute top-3 left-3 flex flex-col space-y-2">
                            {product.isFeatured && (
                              <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                Featured
                              </span>
                            )}
                            {product.isPopular && (
                              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                Popular
                              </span>
                            )}
                            {product.isNew && (
                              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                New
                              </span>
                            )}
                          </div>

                          {/* Discount Badge */}
                          {product.originalPrice > product.price && (
                            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                            </div>
                          )}

                          {/* Overlay Actions */}
                          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                            <Button
                              onClick={() => handlePreview(product)}
                              className="bg-white text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-lg font-medium"
                            >
                              👁️ Preview
                            </Button>
                            <Button
                              onClick={() => handleDownload(product)}
                              className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
                            >
                              💾 Download
                            </Button>
                          </div>
                        </div>

                        {/* Product Content */}
                        <div className="p-6">
                          {/* Seller Info */}
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                              {product.seller.avatar}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {product.seller.name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {product.seller.level}
                              </p>
                            </div>
                          </div>

                          {/* Product Title & Description */}
                          <div className="mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                              {product.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                              {product.description}
                            </p>
                          </div>

                          {/* Product Info */}
                          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                            <div>
                              <p className="text-gray-500 dark:text-gray-400">File Size</p>
                              <p className="font-medium text-gray-900 dark:text-white">{product.fileSize}</p>
                            </div>
                            <div>
                              <p className="text-gray-500 dark:text-gray-400">Format</p>
                              <p className="font-medium text-gray-900 dark:text-white">{product.fileType}</p>
                            </div>
                            <div>
                              <p className="text-gray-500 dark:text-gray-400">Downloads</p>
                              <p className="font-medium text-gray-900 dark:text-white">{product.downloads.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-500 dark:text-gray-400">Updated</p>
                              <p className="font-medium text-gray-900 dark:text-white">{product.lastUpdated}</p>
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1 mb-4">
                            {product.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 text-xs rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                            {product.tags.length > 3 && (
                              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                                +{product.tags.length - 3}
                              </span>
                            )}
                          </div>

                          {/* Rating & Reviews */}
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="flex items-center space-x-1">
                              {renderStars(product.rating)}
                              <span className="text-sm font-medium text-gray-900 dark:text-white ml-1">
                                {product.rating}
                              </span>
                            </div>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              ({product.reviewCount} reviews)
                            </span>
                          </div>

                          {/* Features */}
                          <div className="mb-4">
                            <ul className="space-y-1">
                              {product.features.slice(0, 2).map((feature) => (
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
                                  ${product.price}
                                </span>
                                {product.originalPrice > product.price && (
                                  <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                                    ${product.originalPrice}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                Instant Download
                              </p>
                            </div>
                            
                            <Button
                              onClick={() => handleDownload(product)}
                              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-6 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
                            >
                              Buy Now
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📦</div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    No products found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Try adjusting your filters or search terms
                  </p>
                  <Button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                      setSelectedTags([]);
                      setPriceRange([0, 500]);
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

      {/* Preview Modal */}
      <AnimatePresence>
        {previewModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
            onClick={() => setPreviewModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {previewModal.title}
                  </h2>
                  <Button
                    onClick={() => setPreviewModal(null)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </Button>
                </div>
                
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg h-96 flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="text-6xl mb-4">{previewModal.images[0]}</div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Preview content would be displayed here
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                      {previewModal.fileType} • {previewModal.fileSize}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      ${previewModal.price}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {previewModal.downloads.toLocaleString()} downloads
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      handleDownload(previewModal);
                      setPreviewModal(null);
                    }}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-8 py-3 rounded-lg font-medium"
                  >
                    Buy & Download
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DigitalProducts;