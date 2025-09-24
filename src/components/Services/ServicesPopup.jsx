import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  XMarkIcon,
  CheckIcon,
  StarIcon,
  ClockIcon,
  CurrencyDollarIcon,
  ArrowRightIcon,
  SparklesIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  DevicePhoneMobileIcon,
  MegaphoneIcon,
  ShieldCheckIcon,
  CogIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

const ServicesPopup = ({ isOpen, onClose }) => {
  // Mock services data with icons
  const services = [
    {
      id: 1,
      title: 'Website Development',
      category: 'Web Development',
      description: 'Professional web development services including modern responsive websites and web applications with cutting-edge technologies.',
      price: 'Starting at $1,499',
      originalPrice: '$2,499',
      rating: 5,
      reviews: 127,
      deliveryTime: '7-14 Days',
      commission: '20%',
      icon: GlobeAltIcon,
      features: [
        'Responsive Design',
        'SEO Optimization', 
        'CMS Integration',
        'Performance Optimization',
        'Mobile-First Approach',
        '6 Months Support'
      ],
      tags: ['React', 'Next.js', 'TailwindCSS', 'SEO']
    },
    {
      id: 2,
      title: 'Crypto Token Creation',
      category: 'Blockchain',
      description: 'Launch your own cryptocurrency token with smart contracts, tokenomics, and deployment support on multiple blockchains.',
      price: 'Starting at $2,999',
      originalPrice: '$4,999',
      rating: 5,
      reviews: 89,
      deliveryTime: '14-21 Days',
      commission: '25%',
      icon: CurrencyDollarIcon,
      features: [
        'Smart Contract Development',
        'Token Economics Design',
        'Audit & Security',
        'Exchange Listing Support',
        'Multi-chain Deployment',
        'Whitepaper Creation'
      ],
      tags: ['Solidity', 'Ethereum', 'BSC', 'Polygon']
    },
    {
      id: 3,
      title: 'Chatbot Development',
      category: 'AI Solutions',
      description: 'AI-powered chatbots for customer service, lead generation, and automated business processes with natural language processing.',
      price: 'Starting at $999',
      originalPrice: '$1,499',
      rating: 5,
      reviews: 156,
      deliveryTime: '5-10 Days',
      commission: '22%',
      icon: ChatBubbleLeftRightIcon,
      features: [
        'Natural Language Processing',
        'Multi-platform Integration',
        'Custom Training',
        'Analytics Dashboard',
        '24/7 Support',
        'API Integration'
      ],
      tags: ['AI', 'NLP', 'Machine Learning', 'API']
    },
    {
      id: 4,
      title: 'Mobile App Development',
      category: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android with modern UI/UX and robust functionality.',
      price: 'Starting at $3,499',
      originalPrice: '$5,499',
      rating: 5,
      reviews: 94,
      deliveryTime: '21-30 Days',
      commission: '18%',
      icon: DevicePhoneMobileIcon,
      features: [
        'iOS & Android Development',
        'Cross-platform Solutions',
        'UI/UX Design',
        'Backend Integration',
        'App Store Deployment',
        'Maintenance & Updates'
      ],
      tags: ['React Native', 'Flutter', 'iOS', 'Android']
    },
    {
      id: 5,
      title: 'Digital Marketing',
      category: 'Marketing',
      description: 'Comprehensive digital marketing strategy and execution including SEO, social media, and content marketing.',
      price: 'Starting at $799/month',
      originalPrice: '$1,299/month',
      rating: 5,
      reviews: 203,
      deliveryTime: 'Ongoing',
      commission: '30%',
      icon: MegaphoneIcon,
      features: [
        'SEO Optimization',
        'Social Media Management',
        'Content Creation',
        'Analytics Reporting',
        'PPC Campaigns',
        'Brand Strategy'
      ],
      tags: ['SEO', 'Social Media', 'Content', 'Analytics']
    },
    {
      id: 6,
      title: 'Cybersecurity Audit',
      category: 'Security',
      description: 'Comprehensive security assessment and penetration testing to protect your digital assets and infrastructure.',
      price: 'Starting at $1,999',
      originalPrice: '$2,999',
      rating: 5,
      reviews: 67,
      deliveryTime: '10-14 Days',
      commission: '25%',
      icon: ShieldCheckIcon,
      features: [
        'Vulnerability Assessment',
        'Penetration Testing',
        'Security Recommendations',
        'Compliance Check',
        'Risk Analysis',
        'Security Training'
      ],
      tags: ['Security', 'Penetration Testing', 'Compliance', 'Risk Assessment']
    }
  ];

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9,
      y: 20
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9,
      y: 20,
      transition: {
        duration: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-4 sm:p-6">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <CogIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">
                      Our Services
                    </h2>
                    <p className="text-white/80 text-sm">
                      Professional Digital Solutions
                    </p>
                  </div>
                </div>
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-200"
                >
                  <XMarkIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {services.map((service, index) => (
                  <motion.div
                    key={service.id}
                    custom={index}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                    }}
                    className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    {/* Service Header */}
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <StarIconSolid
                              key={i}
                              className={`w-3 h-3 sm:w-4 sm:h-4 ${
                                i < service.rating ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                        {service.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2">
                        {service.description}
                      </p>

                      {/* Price */}
                      <div className="flex items-center space-x-2 mb-4">
                        <span className="text-lg sm:text-xl font-bold text-gray-900">
                          {service.price}
                        </span>
                        {service.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            {service.originalPrice}
                          </span>
                        )}
                      </div>

                      {/* Features */}
                      <div className="space-y-2 mb-4">
                        {service.features.slice(0, 3).map((feature, idx) => (
                          <div key={idx} className="flex items-center text-xs sm:text-sm text-gray-600">
                            <CheckIcon className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span className="truncate">{feature}</span>
                          </div>
                        ))}
                        {service.features.length > 3 && (
                          <div className="text-xs text-gray-500">
                            +{service.features.length - 3} more features
                          </div>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="text-center p-2 bg-blue-50 rounded-lg">
                          <ClockIcon className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 mx-auto mb-1" />
                          <div className="text-xs font-medium text-gray-900">
                            {service.deliveryTime}
                          </div>
                        </div>
                        <div className="text-center p-2 bg-green-50 rounded-lg">
                          <StarIcon className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mx-auto mb-1" />
                          <div className="text-xs font-medium text-gray-900">
                            {service.rating}.0
                          </div>
                        </div>
                        <div className="text-center p-2 bg-purple-50 rounded-lg">
                          <CurrencyDollarIcon className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 mx-auto mb-1" />
                          <div className="text-xs font-medium text-gray-900">
                            {service.commission}
                          </div>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {service.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Button */}
                      <motion.button
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)'
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 font-medium flex items-center justify-center space-x-2 shadow-lg text-sm sm:text-base"
                      >
                        <span>Order Service</span>
                        <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100"
              >
                <div className="text-center">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                    Need a Custom Solution?
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4">
                    Contact us for personalized services tailored to your specific business needs.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 sm:py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium shadow-md border border-blue-200 text-sm sm:text-base"
                  >
                    Contact Us
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServicesPopup;