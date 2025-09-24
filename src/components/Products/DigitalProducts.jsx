import React, { useState } from 'react';

const DigitalProducts = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock digital products data - will be replaced with Firebase data
  const products = [
    {
      id: 1,
      title: 'Complete Web Development Course',
      description: 'Master modern web development with HTML, CSS, JavaScript, React, and Node.js',
      category: 'course',
      price: 99.99,
      originalPrice: 199.99,
      discount: 50,
      image: '📚',
      rating: 4.8,
      reviews: 1250,
      downloads: 5420,
      author: 'John Developer',
      tags: ['Web Development', 'React', 'JavaScript', 'Node.js'],
      features: [
        '50+ hours of video content',
        'Source code included',
        'Certificate of completion',
        'Lifetime access',
        '24/7 support'
      ],
      preview: 'https://example.com/preview',
      isPopular: true,
      isBestseller: true
    },
    {
      id: 2,
      title: 'Digital Marketing Mastery Ebook',
      description: 'Complete guide to digital marketing strategies, SEO, social media, and PPC',
      category: 'ebook',
      price: 29.99,
      originalPrice: 49.99,
      discount: 40,
      image: '📖',
      rating: 4.6,
      reviews: 890,
      downloads: 3200,
      author: 'Sarah Marketing',
      tags: ['Digital Marketing', 'SEO', 'Social Media', 'PPC'],
      features: [
        '300+ pages of content',
        'Case studies included',
        'Templates and checklists',
        'Regular updates',
        'Email support'
      ],
      preview: 'https://example.com/preview',
      isPopular: false,
      isBestseller: true
    },
    {
      id: 3,
      title: 'Professional Website Templates Pack',
      description: 'Collection of 20 responsive website templates for various industries',
      category: 'template',
      price: 49.99,
      originalPrice: 99.99,
      discount: 50,
      image: '🎨',
      rating: 4.7,
      reviews: 650,
      downloads: 2100,
      author: 'Design Studio',
      tags: ['Templates', 'Responsive', 'HTML', 'CSS'],
      features: [
        '20 unique templates',
        'Fully responsive design',
        'Easy customization',
        'Documentation included',
        'Free updates'
      ],
      preview: 'https://example.com/preview',
      isPopular: true,
      isBestseller: false
    },
    {
      id: 4,
      title: 'SEO Optimization Toolkit',
      description: 'Complete toolkit with templates, checklists, and guides for SEO success',
      category: 'toolkit',
      price: 39.99,
      originalPrice: 79.99,
      discount: 50,
      image: '🔧',
      rating: 4.5,
      reviews: 420,
      downloads: 1800,
      author: 'SEO Expert',
      tags: ['SEO', 'Templates', 'Checklists', 'Analytics'],
      features: [
        'SEO audit templates',
        'Keyword research tools',
        'Content optimization guides',
        'Analytics templates',
        'Video tutorials'
      ],
      preview: 'https://example.com/preview',
      isPopular: false,
      isBestseller: false
    },
    {
      id: 5,
      title: 'Social Media Content Calendar',
      description: 'Pre-designed content calendar with 365 days of social media post ideas',
      category: 'template',
      price: 19.99,
      originalPrice: 39.99,
      discount: 50,
      image: '📅',
      rating: 4.4,
      reviews: 320,
      downloads: 1500,
      author: 'Content Creator',
      tags: ['Social Media', 'Content', 'Calendar', 'Marketing'],
      features: [
        '365 post ideas',
        'Multiple formats',
        'Editable templates',
        'Hashtag suggestions',
        'Engagement tips'
      ],
      preview: 'https://example.com/preview',
      isPopular: false,
      isBestseller: false
    },
    {
      id: 6,
      title: 'E-commerce Business Plan Template',
      description: 'Professional business plan template specifically designed for e-commerce startups',
      category: 'template',
      price: 24.99,
      originalPrice: 49.99,
      discount: 50,
      image: '💼',
      rating: 4.6,
      reviews: 280,
      downloads: 950,
      author: 'Business Consultant',
      tags: ['Business Plan', 'E-commerce', 'Startup', 'Template'],
      features: [
        'Complete business plan structure',
        'Financial projections',
        'Market analysis templates',
        'Investor pitch deck',
        'Implementation guide'
      ],
      preview: 'https://example.com/preview',
      isPopular: false,
      isBestseller: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'course', name: 'Courses', count: products.filter(p => p.category === 'course').length },
    { id: 'ebook', name: 'Ebooks', count: products.filter(p => p.category === 'ebook').length },
    { id: 'template', name: 'Templates', count: products.filter(p => p.category === 'template').length },
    { id: 'toolkit', name: 'Toolkits', count: products.filter(p => p.category === 'toolkit').length }
  ];

  const sortOptions = [
    { id: 'popular', name: 'Most Popular' },
    { id: 'newest', name: 'Newest First' },
    { id: 'price_low', name: 'Price: Low to High' },
    { id: 'price_high', name: 'Price: High to Low' },
    { id: 'rating', name: 'Highest Rated' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return b.id - a.id;
      case 'price_low':
        return a.price - b.price;
      case 'price_high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'popular':
      default:
        return b.downloads - a.downloads;
    }
  });

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={i} className="text-gray-300">★</span>);
    }
    return stars;
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Digital Products</h1>
          <p className="text-gray-600">Discover premium digital products to boost your business</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-400">🔍</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className="text-sm text-gray-500">({category.count})</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Price Range Filter */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Range</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-gray-600">Under $25</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-gray-600">$25 - $50</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-gray-600">$50 - $100</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-gray-600">Over $100</span>
                  </label>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <div className="flex items-center">
                        {renderStars(rating)}
                        <span className="ml-1 text-gray-600">& up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition duration-300">
                  {/* Product Image/Icon */}
                  <div className="relative p-6 text-center bg-gradient-to-br from-blue-50 to-purple-50">
                    <div className="text-6xl mb-4">{product.image}</div>
                    {product.isPopular && (
                      <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        Popular
                      </div>
                    )}
                    {product.isBestseller && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        Bestseller
                      </div>
                    )}
                    {product.discount > 0 && (
                      <div className="absolute bottom-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        -{product.discount}%
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Author */}
                    <div className="text-sm text-gray-500 mb-3">
                      by {product.author}
                    </div>

                    {/* Rating and Reviews */}
                    <div className="flex items-center mb-3">
                      <div className="flex items-center mr-2">
                        {renderStars(product.rating)}
                      </div>
                      <span className="text-sm text-gray-600">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {product.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-green-600">
                          ${product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-gray-500 line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">
                        {product.downloads} downloads
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold">
                        Buy Now
                      </button>
                      <div className="flex space-x-2">
                        <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition duration-300 text-sm">
                          Preview
                        </button>
                        <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition duration-300 text-sm">
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            {sortedProducts.length > 0 && (
              <div className="text-center mt-8">
                <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition duration-300">
                  Load More Products
                </button>
              </div>
            )}

            {/* No Results */}
            {sortedProducts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>

        {/* Featured Section */}
        <div className="mt-12 bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.filter(p => p.isBestseller).slice(0, 3).map((product) => (
              <div key={product.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-4xl">{product.image}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{product.title}</h4>
                  <div className="flex items-center mt-1">
                    {renderStars(product.rating)}
                    <span className="ml-2 text-sm text-gray-600">{product.rating}</span>
                  </div>
                  <div className="text-lg font-bold text-green-600 mt-1">
                    ${product.price}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalProducts;