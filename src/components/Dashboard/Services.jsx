import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const services = [
    {
      id: 1,
      title: "Web Development",
      description: "Professional website development with modern technologies",
      price: 299,
      category: "development",
      image: "🌐",
      rating: 4.8,
      reviews: 124,
      commission: 15
    },
    {
      id: 2,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies for your business",
      price: 199,
      category: "marketing",
      image: "📱",
      rating: 4.7,
      reviews: 89,
      commission: 12
    },
    {
      id: 3,
      title: "Graphic Design",
      description: "Creative and professional graphic design services",
      price: 149,
      category: "design",
      image: "🎨",
      rating: 4.9,
      reviews: 156,
      commission: 10
    },
    {
      id: 4,
      title: "SEO Optimization",
      description: "Improve your search engine rankings and visibility",
      price: 249,
      category: "marketing",
      image: "🔍",
      rating: 4.6,
      reviews: 78,
      commission: 18
    },
    {
      id: 5,
      title: "Content Writing",
      description: "High-quality content creation for your brand",
      price: 99,
      category: "content",
      image: "✍️",
      rating: 4.5,
      reviews: 92,
      commission: 8
    },
    {
      id: 6,
      title: "Social Media Management",
      description: "Complete social media management and growth strategies",
      price: 179,
      category: "marketing",
      image: "📊",
      rating: 4.7,
      reviews: 67,
      commission: 14
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'development', name: 'Development' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'design', name: 'Design' },
    { id: 'content', name: 'Content' }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Services</h1>
          <div className="flex space-x-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div key={service.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{service.image}</div>
                  <div className="text-right">
                    <div className="flex items-center text-yellow-400">
                      <span className="text-sm font-medium text-gray-700 mr-1">
                        {service.rating}
                      </span>
                      ⭐
                    </div>
                    <div className="text-xs text-gray-500">
                      {service.reviews} reviews
                    </div>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold text-blue-600">
                    ${service.price}
                  </div>
                  <div className="text-sm text-green-600 font-medium">
                    {service.commission}% Commission
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Link
                    to={`/dashboard/services/${service.id}`}
                    className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
                  >
                    View Details
                  </Link>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300">
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No services found
            </h3>
            <p className="text-gray-600">
              Try selecting a different category or check back later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;