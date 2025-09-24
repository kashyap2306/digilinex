import React, { useState } from 'react';

const ProductDetail = ({ productId }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Mock product data - will be replaced with Firebase data
  const product = {
    id: 1,
    title: 'Complete Web Development Course',
    description: 'Master modern web development with HTML, CSS, JavaScript, React, and Node.js. This comprehensive course takes you from beginner to advanced level with hands-on projects and real-world applications.',
    longDescription: `
      This comprehensive web development course is designed to take you from a complete beginner to a professional web developer. 
      You'll learn the latest technologies and best practices used in the industry today.

      The course covers everything you need to know to build modern, responsive websites and web applications. 
      You'll start with the fundamentals of HTML and CSS, then progress to JavaScript, React, and Node.js.

      By the end of this course, you'll have built several real-world projects that you can add to your portfolio 
      and show to potential employers or clients.
    `,
    category: 'course',
    price: 99.99,
    originalPrice: 199.99,
    discount: 50,
    images: ['📚', '💻', '🎯', '🚀'],
    rating: 4.8,
    reviews: 1250,
    downloads: 5420,
    author: {
      name: 'John Developer',
      avatar: '👨‍💻',
      bio: 'Senior Full Stack Developer with 10+ years of experience',
      courses: 15,
      students: 50000
    },
    tags: ['Web Development', 'React', 'JavaScript', 'Node.js', 'HTML', 'CSS'],
    features: [
      '50+ hours of video content',
      'Source code included',
      'Certificate of completion',
      'Lifetime access',
      '24/7 support',
      'Mobile app access',
      'Downloadable resources',
      'Community access'
    ],
    requirements: [
      'Basic computer skills',
      'No prior programming experience required',
      'A computer with internet connection',
      'Willingness to learn and practice'
    ],
    whatYouLearn: [
      'Build responsive websites with HTML and CSS',
      'Master JavaScript fundamentals and ES6+',
      'Create interactive web applications with React',
      'Build backend APIs with Node.js and Express',
      'Work with databases (MongoDB)',
      'Deploy applications to the cloud',
      'Use Git for version control',
      'Follow industry best practices'
    ],
    curriculum: [
      {
        section: 'HTML & CSS Fundamentals',
        lectures: 12,
        duration: '3 hours',
        topics: ['HTML Structure', 'CSS Styling', 'Responsive Design', 'Flexbox & Grid']
      },
      {
        section: 'JavaScript Essentials',
        lectures: 18,
        duration: '5 hours',
        topics: ['Variables & Functions', 'DOM Manipulation', 'Events', 'ES6 Features']
      },
      {
        section: 'React Development',
        lectures: 25,
        duration: '8 hours',
        topics: ['Components', 'State Management', 'Hooks', 'Routing']
      },
      {
        section: 'Backend with Node.js',
        lectures: 20,
        duration: '6 hours',
        topics: ['Express.js', 'APIs', 'Database Integration', 'Authentication']
      },
      {
        section: 'Full Stack Projects',
        lectures: 15,
        duration: '4 hours',
        topics: ['E-commerce Site', 'Social Media App', 'Portfolio Website']
      }
    ],
    reviews: [
      {
        id: 1,
        user: 'Sarah Johnson',
        avatar: '👩‍💼',
        rating: 5,
        date: '2024-01-10',
        comment: 'Excellent course! Very comprehensive and well-structured. The instructor explains everything clearly and the projects are really helpful for building a portfolio.'
      },
      {
        id: 2,
        user: 'Mike Chen',
        avatar: '👨‍💻',
        rating: 5,
        date: '2024-01-08',
        comment: 'Best web development course I\'ve taken. The content is up-to-date and the hands-on approach really helps with learning.'
      },
      {
        id: 3,
        user: 'Emma Davis',
        avatar: '👩‍🎨',
        rating: 4,
        date: '2024-01-05',
        comment: 'Great course overall. Learned a lot about React and Node.js. Would recommend to anyone starting their web development journey.'
      }
    ],
    relatedProducts: [
      { id: 2, title: 'Advanced React Patterns', price: 79.99, image: '⚛️', rating: 4.7 },
      { id: 3, title: 'Node.js Masterclass', price: 89.99, image: '🟢', rating: 4.6 },
      { id: 4, title: 'JavaScript Algorithms', price: 69.99, image: '🧮', rating: 4.8 }
    ],
    preview: 'https://example.com/preview',
    isPopular: true,
    isBestseller: true,
    lastUpdated: '2024-01-01'
  };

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

  const handleAddToCart = () => {
    // Add to cart logic will be implemented here
    console.log(`Adding ${quantity} of product ${product.id} to cart`);
    alert('Product added to cart!');
  };

  const handleBuyNow = () => {
    // Buy now logic will be implemented here
    console.log(`Buying ${quantity} of product ${product.id}`);
    // Redirect to checkout
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <a href="#" className="hover:text-blue-600">Home</a>
            <span>›</span>
            <a href="#" className="hover:text-blue-600">Digital Products</a>
            <span>›</span>
            <a href="#" className="hover:text-blue-600">{product.category}</a>
            <span>›</span>
            <span className="text-gray-900">{product.title}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Images and Info */}
          <div className="lg:col-span-2">
            {/* Product Images */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="text-center mb-6">
                <div className="text-8xl mb-4">{product.images[selectedImage]}</div>
                <div className="flex justify-center space-x-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`text-3xl p-2 rounded-lg border-2 transition duration-300 ${
                        selectedImage === index
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {image}
                    </button>
                  ))}
                </div>
              </div>

              {/* Badges */}
              <div className="flex justify-center space-x-2 mb-4">
                {product.isPopular && (
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Popular
                  </span>
                )}
                {product.isBestseller && (
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Bestseller
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    -{product.discount}% OFF
                  </span>
                )}
              </div>

              {/* Preview Button */}
              <div className="text-center">
                <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition duration-300">
                  🎥 Preview Course
                </button>
              </div>
            </div>

            {/* Product Details Tabs */}
            <div className="bg-white rounded-lg shadow">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 px-6">
                  {[
                    { id: 'overview', name: 'Overview' },
                    { id: 'curriculum', name: 'Curriculum' },
                    { id: 'reviews', name: 'Reviews' },
                    { id: 'instructor', name: 'Instructor' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                      <p className="text-gray-600 leading-relaxed">{product.longDescription}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">What You'll Learn</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {product.whatYouLearn.map((item, index) => (
                          <div key={index} className="flex items-start">
                            <span className="text-green-500 mr-2">✓</span>
                            <span className="text-gray-600">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
                      <ul className="space-y-1">
                        {product.requirements.map((req, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-blue-500 mr-2">•</span>
                            <span className="text-gray-600">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {product.features.map((feature, index) => (
                          <div key={index} className="flex items-center">
                            <span className="text-blue-500 mr-2">🎯</span>
                            <span className="text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Curriculum Tab */}
                {activeTab === 'curriculum' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Course Content</h3>
                    <div className="space-y-3">
                      {product.curriculum.map((section, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg">
                          <div className="p-4 bg-gray-50">
                            <div className="flex justify-between items-center">
                              <h4 className="font-semibold text-gray-900">{section.section}</h4>
                              <div className="text-sm text-gray-500">
                                {section.lectures} lectures • {section.duration}
                              </div>
                            </div>
                          </div>
                          <div className="p-4">
                            <div className="grid grid-cols-2 gap-2">
                              {section.topics.map((topic, topicIndex) => (
                                <div key={topicIndex} className="text-sm text-gray-600">
                                  • {topic}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Student Reviews</h3>
                      <div className="flex items-center">
                        {renderStars(product.rating)}
                        <span className="ml-2 text-gray-600">
                          {product.rating} ({product.reviews.length} reviews)
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {product.reviews.map((review) => (
                        <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                          <div className="flex items-center mb-2">
                            <div className="text-2xl mr-3">{review.avatar}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-gray-900">{review.user}</h4>
                                <span className="text-sm text-gray-500">{review.date}</span>
                              </div>
                              <div className="flex items-center mt-1">
                                {renderStars(review.rating)}
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-600">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Instructor Tab */}
                {activeTab === 'instructor' && (
                  <div className="space-y-6">
                    <div className="flex items-center">
                      <div className="text-6xl mr-6">{product.author.avatar}</div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{product.author.name}</h3>
                        <p className="text-gray-600 mb-2">{product.author.bio}</p>
                        <div className="flex space-x-4 text-sm text-gray-500">
                          <span>{product.author.courses} courses</span>
                          <span>{product.author.students.toLocaleString()} students</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Purchase Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h2>
                <div className="flex items-center mb-3">
                  {renderStars(product.rating)}
                  <span className="ml-2 text-sm text-gray-600">
                    ({product.reviews.length} reviews)
                  </span>
                </div>
                <div className="text-sm text-gray-500 mb-4">
                  by {product.author.name}
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-3xl font-bold text-green-600">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-lg text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                {product.discount > 0 && (
                  <div className="text-sm text-red-600 font-semibold">
                    Save ${(product.originalPrice - product.price).toFixed(2)} ({product.discount}% off)
                  </div>
                )}
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mb-6">
                <button
                  onClick={handleBuyNow}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
                >
                  Buy Now
                </button>
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition duration-300 font-semibold"
                >
                  Add to Cart
                </button>
              </div>

              {/* Product Stats */}
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Downloads:</span>
                  <span className="font-semibold">{product.downloads.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Last Updated:</span>
                  <span className="font-semibold">{product.lastUpdated}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-semibold capitalize">{product.category}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="mt-4">
                <div className="flex flex-wrap gap-1">
                  {product.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Related Products */}
            <div className="bg-white rounded-lg shadow p-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Products</h3>
              <div className="space-y-3">
                {product.relatedProducts.map((related) => (
                  <div key={related.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition duration-300 cursor-pointer">
                    <div className="text-2xl">{related.image}</div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{related.title}</h4>
                      <div className="flex items-center mt-1">
                        {renderStars(related.rating)}
                        <span className="ml-1 text-xs text-gray-600">{related.rating}</span>
                      </div>
                      <div className="text-sm font-semibold text-green-600">${related.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;