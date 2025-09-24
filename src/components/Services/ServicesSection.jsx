import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CurrencyDollarIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  DevicePhoneMobileIcon,
  CogIcon,
  CommandLineIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  LinkIcon,
  ClipboardDocumentIcon
} from '@heroicons/react/24/outline';
import ServiceOrderForm from './ServiceOrderForm';

const ServicesSection = ({ user, isAffiliateApproved = false, isSidebarOpen }) => {
  const [copiedLink, setCopiedLink] = useState(null);
  const [orderFormOpen, setOrderFormOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'crypto-token',
      title: 'Crypto Token Creation',
      description: 'Launch your own cryptocurrency token with smart contracts, tokenomics, and deployment support.',
      icon: CurrencyDollarIcon,
      price: 'Starting at $2,999',
      features: ['Smart Contract Development', 'Token Economics Design', 'Audit & Security', 'Exchange Listing Support'],
      commission: '25%',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      id: 'website-dev',
      title: 'Website Development',
      description: 'Professional web development services including modern responsive websites and web applications.',
      icon: GlobeAltIcon,
      price: 'Starting at $1,499',
      features: ['Responsive Design', 'SEO Optimization', 'CMS Integration', 'Performance Optimization'],
      commission: '20%',
      gradient: 'from-blue-400 to-purple-500'
    },
    {
      id: 'chatbot-dev',
      title: 'Chatbot Development',
      description: 'AI-powered chatbots for customer service, lead generation, and automated business processes.',
      icon: ChatBubbleLeftRightIcon,
      price: 'Starting at $999',
      features: ['AI Integration', 'Multi-platform Support', 'Natural Language Processing', '24/7 Automation'],
      commission: '20%',
      gradient: 'from-green-400 to-cyan-500'
    },
    {
      id: 'mlm-plan',
      title: 'MLM Plan Development',
      description: 'Complete MLM software solutions with compensation plans, genealogy trees, and payment systems.',
      icon: ChartBarIcon,
      price: 'Starting at $3,999',
      features: ['Compensation Plans', 'Genealogy System', 'E-wallet Integration', 'Admin Dashboard'],
      commission: '30%',
      gradient: 'from-purple-400 to-pink-500'
    },
    {
      id: 'mobile-app',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android with modern UI/UX.',
      icon: DevicePhoneMobileIcon,
      price: 'Starting at $4,999',
      features: ['Cross-platform Development', 'Native Performance', 'App Store Optimization', 'Push Notifications'],
      commission: '25%',
      gradient: 'from-indigo-400 to-blue-500'
    },
    {
      id: 'business-automation',
      title: 'Business Automation',
      description: 'Streamline your business processes with custom automation solutions and workflow optimization.',
      icon: CogIcon,
      price: 'Starting at $1,999',
      features: ['Process Automation', 'Workflow Design', 'Integration Services', 'Analytics Dashboard'],
      commission: '20%',
      gradient: 'from-red-400 to-orange-500'
    },
    {
      id: 'telegram-bot',
      title: 'Telegram Bot',
      description: 'Custom Telegram bots for community management, trading signals, and automated interactions.',
      icon: CommandLineIcon,
      price: 'Starting at $799',
      features: ['Custom Commands', 'API Integration', 'User Management', 'Analytics Tracking'],
      commission: '20%',
      gradient: 'from-cyan-400 to-teal-500'
    },
    {
      id: 'crypto-audit',
      title: 'Crypto Audit',
      description: 'Comprehensive security audits for smart contracts, DeFi protocols, and blockchain applications.',
      icon: ShieldCheckIcon,
      price: 'Starting at $2,499',
      features: ['Smart Contract Audit', 'Security Assessment', 'Vulnerability Testing', 'Compliance Review'],
      commission: '25%',
      gradient: 'from-emerald-400 to-green-500'
    }
  ];

  const generateReferralLink = (serviceId) => {
    if (!user || !isAffiliateApproved) return null;
    return `https://digilinex.com/services/${serviceId}?ref=${user.id}`;
  };

  const copyReferralLink = async (serviceId) => {
    const link = generateReferralLink(serviceId);
    if (link) {
      try {
        await navigator.clipboard.writeText(link);
        setCopiedLink(serviceId);
        setTimeout(() => setCopiedLink(null), 2000);
      } catch (err) {
        console.error('Failed to copy link:', err);
      }
    }
  };

  const handleOrderService = (service) => {
    setSelectedService(service);
    setOrderFormOpen(true);
  };

  const handleCloseOrderForm = () => {
    setOrderFormOpen(false);
    setSelectedService(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold crypto-text-gradient mb-4">
          Our Services
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Comprehensive digital solutions to transform your business. From blockchain development to mobile apps, 
          we deliver cutting-edge technology solutions.
        </p>
      </div>

      {/* Services Grid */}
      <div className={`grid gap-4 ${
        // Mobile: Always 2 columns
        'grid-cols-2 ' +
        // Desktop: 4 columns when sidebar closed, 3 when open
        (isSidebarOpen 
          ? 'lg:grid-cols-3' 
          : 'lg:grid-cols-4'
        )
      }`}>
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="crypto-card group hover:scale-105 transition-all duration-300 h-fit"
          >
            {/* Service Icon & Title */}
            <div className="p-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${service.gradient} p-2 mb-3`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-base font-semibold text-white mb-2 line-clamp-2">
                {service.title}
              </h3>
              
              <p className="text-gray-400 text-xs mb-3 line-clamp-2">
                {service.description}
              </p>

              {/* Price */}
              <div className="text-cyan-400 font-semibold mb-3 text-sm">
                {service.price}
              </div>

              {/* Features - Compact */}
              <div className="space-y-1 mb-4">
                {service.features.slice(0, 3).map((feature, idx) => (
                  <div key={idx} className="flex items-center text-xs text-gray-300">
                    <div className="w-1 h-1 bg-cyan-400 rounded-full mr-2 flex-shrink-0" />
                    <span className="truncate">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                {/* Get Service Button */}
                <button 
                  onClick={() => handleOrderService(service)}
                  className="w-full btn-crypto-primary text-xs py-2 hover:scale-105 transition-transform duration-300"
                >
                  Get Service
                </button>

                {/* Referral Link Section - Only show if affiliate approved */}
                {isAffiliateApproved && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Commission:</span>
                      <span className="text-green-400 font-semibold">
                        {service.commission}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => copyReferralLink(service.id)}
                      className="w-full flex items-center justify-center space-x-1 px-2 py-1.5 
                               bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-xs"
                    >
                      {copiedLink === service.id ? (
                        <>
                          <ClipboardDocumentIcon className="w-3 h-3 text-green-400" />
                          <span className="text-green-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <LinkIcon className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-300">Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Affiliate Status Message */}
                {!isAffiliateApproved && user && (
                  <div className="text-xs text-gray-500 text-center">
                    Join affiliate program to earn
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Affiliate Program CTA */}
      {!isAffiliateApproved && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="crypto-card p-8 text-center border-cyan-400/30"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold crypto-text-gradient mb-4">
              💰 Become an Affiliate Partner
            </h3>
            <p className="text-gray-400 mb-6">
              Join our affiliate program and earn up to 30% commission on every sale. 
              Get your unique referral links and start earning today!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">20-30%</div>
                <div className="text-sm text-gray-400">Commission Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">$0</div>
                <div className="text-sm text-gray-400">Joining Fee</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">24/7</div>
                <div className="text-sm text-gray-400">Support</div>
              </div>
            </div>

            <button className="btn-crypto-primary px-8 py-3">
              Join Affiliate Program
            </button>
          </div>
        </motion.div>
      )}

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="crypto-card p-4 text-center">
          <div className="text-2xl font-bold text-cyan-400 mb-1">500+</div>
          <div className="text-sm text-gray-400">Projects Completed</div>
        </div>
        <div className="crypto-card p-4 text-center">
          <div className="text-2xl font-bold text-green-400 mb-1">98%</div>
          <div className="text-sm text-gray-400">Client Satisfaction</div>
        </div>
        <div className="crypto-card p-4 text-center">
          <div className="text-2xl font-bold text-purple-400 mb-1">24/7</div>
          <div className="text-sm text-gray-400">Support Available</div>
        </div>
        <div className="crypto-card p-4 text-center">
          <div className="text-2xl font-bold text-orange-400 mb-1">50+</div>
          <div className="text-sm text-gray-400">Expert Developers</div>
        </div>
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

export default ServicesSection;