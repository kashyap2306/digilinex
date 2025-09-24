import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const ServiceDetail = () => {
  const { id } = useParams();
  const [selectedPackage, setSelectedPackage] = useState('basic');
  
  // Mock service data - will be replaced with Firebase data
  const service = {
    id: 1,
    title: "Web Development",
    description: "Professional website development with modern technologies including React, Node.js, and responsive design.",
    longDescription: "Our comprehensive web development service includes everything you need to establish a strong online presence. We use cutting-edge technologies and follow industry best practices to deliver high-quality, scalable websites that drive results for your business.",
    image: "🌐",
    rating: 4.8,
    reviews: 124,
    category: "development",
    features: [
      "Responsive Design",
      "Modern UI/UX",
      "SEO Optimized",
      "Fast Loading",
      "Mobile Friendly",
      "Cross-browser Compatible"
    ],
    packages: {
      basic: {
        name: "Basic",
        price: 299,
        commission: 15,
        features: [
          "5 Pages Website",
          "Basic SEO Setup",
          "Contact Form",
          "1 Month Support"
        ]
      },
      standard: {
        name: "Standard",
        price: 599,
        commission: 18,
        features: [
          "10 Pages Website",
          "Advanced SEO Setup",
          "Contact & Booking Forms",
          "3 Months Support",
          "Basic Analytics"
        ]
      },
      premium: {
        name: "Premium",
        price: 999,
        commission: 22,
        features: [
          "Unlimited Pages",
          "Complete SEO Package",
          "Custom Forms & Features",
          "6 Months Support",
          "Advanced Analytics",
          "E-commerce Integration"
        ]
      }
    },
    deliveryTime: "7-14 days",
    provider: {
      name: "DigiLinex Team",
      rating: 4.9,
      completedProjects: 250
    }
  };

  const handlePurchase = () => {
    // Purchase logic will be implemented here
    console.log(`Purchasing ${service.title} - ${selectedPackage} package`);
  };

  const handleShare = () => {
    // Share logic will be implemented here
    const shareUrl = `${window.location.origin}/services/${service.id}?ref=USER_REFERRAL_CODE`;
    navigator.clipboard.writeText(shareUrl);
    alert('Affiliate link copied to clipboard!');
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex mb-6" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/dashboard" className="text-blue-600 hover:text-blue-800">
                Dashboard
              </Link>
            </li>
            <li>
              <div className="flex items-center">
                <span className="mx-2 text-gray-400">/</span>
                <Link to="/dashboard/services" className="text-blue-600 hover:text-blue-800">
                  Services
                </Link>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <span className="mx-2 text-gray-400">/</span>
                <span className="text-gray-500">{service.title}</span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Service Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className="text-6xl mr-4">{service.image}</div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {service.title}
                    </h1>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="flex items-center mr-4">
                        ⭐ {service.rating} ({service.reviews} reviews)
                      </span>
                      <span className="mr-4">📦 {service.deliveryTime}</span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {service.category}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleShare}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300"
                >
                  Share & Earn
                </button>
              </div>

              <p className="text-gray-700 mb-6">{service.longDescription}</p>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  What's Included
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Service Provider
                </h3>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-xl">👨‍💻</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{service.provider.name}</h4>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="mr-4">⭐ {service.provider.rating}</span>
                      <span>{service.provider.completedProjects} projects completed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Choose Package
              </h3>
              
              <div className="space-y-4 mb-6">
                {Object.entries(service.packages).map(([key, pkg]) => (
                  <div
                    key={key}
                    className={`border rounded-lg p-4 cursor-pointer transition duration-300 ${
                      selectedPackage === key
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedPackage(key)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{pkg.name}</h4>
                      <div className="text-right">
                        <div className="text-xl font-bold text-blue-600">
                          ${pkg.price}
                        </div>
                        <div className="text-xs text-green-600">
                          {pkg.commission}% commission
                        </div>
                      </div>
                    </div>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {pkg.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <span className="text-green-500 mr-2 text-xs">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Price:</span>
                  <span className="text-xl font-bold text-gray-900">
                    ${service.packages[selectedPackage].price}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">Your Commission:</span>
                  <span className="text-lg font-semibold text-green-600">
                    ${(service.packages[selectedPackage].price * service.packages[selectedPackage].commission / 100).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePurchase}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 mb-3"
              >
                Purchase Now
              </button>
              
              <button
                onClick={handleShare}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
              >
                Share & Earn Commission
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;