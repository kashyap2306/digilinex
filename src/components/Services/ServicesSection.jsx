import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
// Added this comment to force re-compilation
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
  ClipboardDocumentIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import ServiceOrderForm from './ServiceOrderForm';

import { useAuth } from '../../contexts/AuthContext';
import { checkAffiliateStatus } from '../../firebase/firestore';

const ServicesSection = ({ user, isAffiliateApproved = false, isSidebarOpen }) => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [copiedLink, setCopiedLink] = useState(null);
  const [orderFormOpen, setOrderFormOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [affiliatePopupOpen, setAffiliatePopupOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [affiliateStatus, setAffiliateStatus] = useState('inactive');
  const [referralCode, setReferralCode] = useState(null);

  // Resolve effective affiliate approval from Firestore
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        if (!currentUser?.uid) return;
        const res = await checkAffiliateStatus(currentUser.uid);
        if (res.success && res.data) {
          setAffiliateStatus(res.data.affiliateStatus || 'inactive');
          setReferralCode(res.data.referralCode || null);
        }
      } catch (e) {
        console.error('Failed to check affiliate status:', e);
      }
    };
    fetchStatus();
  }, [currentUser?.uid]);

  const effectiveIsAffiliateApproved = (affiliateStatus === 'approved') || isAffiliateApproved;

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

  // Filter services based on search term
  const filteredServices = useMemo(() => {
    if (!searchTerm.trim()) return services;
    
    return services.filter(service =>
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.features.some(feature => 
        feature.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm]);

  const generateReferralLink = (serviceId) => {
    if (!effectiveIsAffiliateApproved || !referralCode) return null;
    return `https://digilinex.com/services/${serviceId}?ref=${referralCode}`;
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
        <h2 className="text-2xl sm:text-3xl font-bold crypto-text-gradient mb-4">
          Our Services
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Comprehensive digital solutions to transform your business. From blockchain development to mobile apps, 
          we deliver cutting-edge technology solutions.
        </p>
      </div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md mx-auto"
      >
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-800/50 backdrop-blur-md border border-gray-700 
                     rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 
                     focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
          />
        </div>
      </motion.div>

      {/* Referral & Earn Promo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="crypto-card p-6 sm:p-8 mb-6 rounded-2xl border-cyan-400/20 relative overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Referral & Earn</h3>
            <p className="text-gray-400 text-sm">Track 2-level referrals, service commissions, and daily DLX rewards.</p>
          </div>
          <a
            href="/referrals"
            className="btn-crypto-primary px-5 py-3 text-sm sm:text-base"
          >
            Open Tracking Dashboard
          </a>
        </div>
      </motion.div>

      {/* Services Grid */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.05, 
              y: -5,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            whileTap={{ scale: 0.98 }}
            className="group h-fit relative overflow-hidden p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/40 to-purple-600/40"
          >
            <div className="crypto-card rounded-[1rem] h-full">
            {/* Hover gradient overlay */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.1 }}
            />
            
            {/* Service Icon & Title */}
            <div className="p-4 sm:p-6 relative z-10">
              <motion.div 
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gradient-to-r ${service.gradient} p-2 sm:p-3 mb-4`}
                whileHover={{ 
                  scale: 1.1, 
                  rotate: 5,
                  transition: { duration: 0.2 }
                }}
              >
                <service.icon className="w-full h-full text-white" />
              </motion.div>
              
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 line-clamp-2 group-hover:text-cyan-300 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-400 text-sm mb-4 line-clamp-3 group-hover:text-gray-300 transition-colors duration-300">
                {service.description}
              </p>

              {/* Price */}
              <motion.div 
                className="text-cyan-400 font-semibold mb-4 text-base sm:text-lg"
                whileHover={{ scale: 1.05 }}
              >
                {service.price}
              </motion.div>

              {/* Features - Compact */}
              <div className="space-y-2 mb-6">
                {service.features.slice(0, 3).map((feature, idx) => (
                  <motion.div 
                    key={idx} 
                    className="flex items-center text-sm text-gray-300"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (index * 0.1) + (idx * 0.05) }}
                    whileHover={{ x: 5, transition: { duration: 0.2 } }}
                  >
                    <motion.div 
                      className="w-2 h-2 bg-cyan-400 rounded-full mr-3 flex-shrink-0"
                      whileHover={{ scale: 1.5 }}
                    />
                    <span className="truncate">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {/* Get Service Button */}
                <motion.button 
                  onClick={() => handleOrderService(service)}
                  className="w-full btn-crypto-primary text-sm sm:text-base py-3 relative overflow-hidden"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 10px 25px rgba(6, 182, 212, 0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.span
                    className="relative z-10"
                    whileHover={{ y: -1 }}
                  >
                    Get Service
                  </motion.span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0"
                    whileHover={{ opacity: 0.2 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>

                {/* Referral Link Section - Only show if affiliate approved */}
                {effectiveIsAffiliateApproved && (
                  <motion.div 
                    className="space-y-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Commission:</span>
                      <motion.span 
                        className="text-green-400 font-semibold"
                        whileHover={{ scale: 1.1 }}
                      >
                        {service.commission}
                      </motion.span>
                    </div>
                    
                    <motion.button
                      onClick={() => copyReferralLink(service.id)}
                      className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 
                               bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
                      whileHover={{ 
                        scale: 1.02,
                        backgroundColor: "rgb(55, 65, 81)"
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        animate={copiedLink === service.id ? { rotate: 360 } : { rotate: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        {copiedLink === service.id ? (
                          <ClipboardDocumentIcon className="w-4 h-4 text-green-400" />
                        ) : (
                          <LinkIcon className="w-4 h-4 text-gray-400" />
                        )}
                      </motion.div>
                      <motion.span 
                        className={copiedLink === service.id ? "text-green-400" : "text-gray-300"}
                        animate={copiedLink === service.id ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {copiedLink === service.id ? "Copied!" : "Copy Link"}
                      </motion.span>
                    </motion.button>
                  </motion.div>
                )}

                {/* Affiliate Status Message */}
                {!effectiveIsAffiliateApproved && (currentUser || user) && (
                  <motion.div 
                    className="text-sm text-gray-500 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Join affiliate program to earn
                  </motion.div>
                )}
              </div>
            </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Affiliate Program CTA */}
      {!effectiveIsAffiliateApproved && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ 
            scale: 1.02,
            transition: { duration: 0.3 }
          }}
          className="crypto-card p-6 sm:p-8 text-center border-cyan-400/30 relative overflow-hidden"
        >
          {/* Background gradient overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0"
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          
          <div className="max-w-2xl mx-auto relative z-10">
            <motion.h3 
              className="text-xl sm:text-2xl font-bold crypto-text-gradient mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              💰 Become an Affiliate Partner
            </motion.h3>
            <motion.p 
              className="text-gray-400 mb-6 text-sm sm:text-base"
              initial={{ opacity: 0.8 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              Join our affiliate program and earn up to 30% commission on every sale. 
              Get your unique referral links and start earning today!
            </motion.p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { value: "20-30%", label: "Commission Rate", color: "text-green-400" },
                { value: "$0", label: "Joining Fee", color: "text-cyan-400" },
                { value: "24/7", label: "Support", color: "text-purple-400" }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + (index * 0.1) }}
                  whileHover={{ 
                    scale: 1.1,
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                >
                  <motion.div 
                    className={`text-xl sm:text-2xl font-bold ${stat.color} mb-1`}
                    whileHover={{ scale: 1.2 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.button 
              className="btn-crypto-primary px-6 sm:px-8 py-3 text-sm sm:text-base relative overflow-hidden"
              onClick={() => navigate('/affiliate-program')}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 15px 35px rgba(6, 182, 212, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <motion.span
                className="relative z-10"
                whileHover={{ y: -1 }}
              >
                Join Affiliate Program
              </motion.span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0"
                whileHover={{ opacity: 0.2 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { value: "500+", label: "Projects Completed", color: "text-cyan-400" },
          { value: "98%", label: "Client Satisfaction", color: "text-green-400" },
          { value: "24/7", label: "Support Available", color: "text-purple-400" },
          { value: "50+", label: "Expert Developers", color: "text-orange-400" }
        ].map((stat, index) => (
          <motion.div 
            key={index}
            className="crypto-card p-4 sm:p-6 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + (index * 0.1) }}
            whileHover={{ 
              scale: 1.05,
              y: -5,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Hover gradient overlay */}
            <motion.div
              className={`absolute inset-0 bg-gradient-to-r ${
                stat.color.includes('cyan') ? 'from-cyan-500/10 to-blue-500/10' :
                stat.color.includes('green') ? 'from-green-500/10 to-emerald-500/10' :
                stat.color.includes('purple') ? 'from-purple-500/10 to-pink-500/10' :
                'from-orange-500/10 to-red-500/10'
              } opacity-0`}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            
            <motion.div 
              className={`text-xl sm:text-2xl font-bold ${stat.color} mb-1 relative z-10`}
              whileHover={{ 
                scale: 1.2,
                transition: { duration: 0.2 }
              }}
            >
              {stat.value}
            </motion.div>
            <motion.div 
              className="text-xs sm:text-sm text-gray-400 relative z-10"
              whileHover={{ color: "rgb(209, 213, 219)" }}
              transition={{ duration: 0.2 }}
            >
              {stat.label}
            </motion.div>
          </motion.div>
        ))}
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