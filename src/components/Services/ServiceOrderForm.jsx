import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';

const ServiceOrderForm = ({ isOpen, onClose, service }) => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    projectName: '',
    description: '',
    requirements: '',
    timeline: '',
    urgency: 'standard',
    additionalFeatures: [],
    contactMethod: 'email',
    phoneNumber: '',
    preferredTime: '',
    specialRequests: '',
    paymentMethod: 'manual',
    paymentNotes: ''
  });

  const urgencyOptions = [
    { value: 'standard', label: 'Standard', multiplier: 1 },
    { value: 'priority', label: 'Priority', multiplier: 1.5 },
    { value: 'urgent', label: 'Urgent', multiplier: 2 }
  ];

  const additionalFeatures = {
    'crypto-token': [
      { id: 'audit', name: 'Smart Contract Audit', price: 500 },
      { id: 'whitepaper', name: 'Technical Whitepaper', price: 300 },
      { id: 'marketing', name: 'Marketing Package', price: 800 }
    ],
    'website-dev': [
      { id: 'ecommerce', name: 'E-commerce Integration', price: 400 },
      { id: 'analytics', name: 'Advanced Analytics', price: 200 },
      { id: 'maintenance', name: '6-Month Maintenance', price: 600 }
    ],
    'chatbot-dev': [
      { id: 'nlp', name: 'Advanced NLP', price: 300 },
      { id: 'integration', name: 'Multi-platform Integration', price: 250 },
      { id: 'analytics', name: 'Conversation Analytics', price: 200 }
    ],
    default: [
      { id: 'support', name: 'Extended Support', price: 200 },
      { id: 'training', name: 'Training Session', price: 150 }
    ]
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFeatureToggle = (featureId) => {
    setFormData(prev => ({
      ...prev,
      additionalFeatures: prev.additionalFeatures.includes(featureId)
        ? prev.additionalFeatures.filter(id => id !== featureId)
        : [...prev.additionalFeatures, featureId]
    }));
  };

  const calculateTotalPrice = () => {
    if (!service) return 0;
    
    const basePrice = parseInt(service.price.replace(/[^0-9]/g, ''));
    const urgencyMultiplier = urgencyOptions.find(opt => opt.value === formData.urgency)?.multiplier || 1;
    const featuresPrice = formData.additionalFeatures.reduce((sum, featureId) => {
      const feature = serviceFeatures.find(f => f.id === featureId);
      return sum + (feature?.price || 0);
    }, 0);
    
    return Math.round((basePrice * urgencyMultiplier) + featuresPrice);
  };

  const isStepValid = (step) => {
    switch (step) {
      case 1:
        return formData.projectName.trim() && formData.description.trim();
      case 2:
        return formData.timeline.trim() && formData.urgency;
      case 3:
        return formData.contactMethod && (formData.contactMethod !== 'phone' || formData.phoneNumber.trim());
      case 4:
        return formData.paymentMethod;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep) && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!isStepValid(4) || !currentUser || !service) return;

    setLoading(true);
    try {
      const orderData = {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        serviceName: service.title,
        serviceCategory: service.category || 'general',
        formData,
        totalPrice: calculateTotalPrice(),
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await addDoc(collection(db, 'orders'), orderData);
      
      addNotification('Order submitted successfully! We will contact you soon.', 'success');
      onClose();
      
      // Reset form
      setCurrentStep(1);
      setFormData({
        projectName: '',
        description: '',
        requirements: '',
        timeline: '',
        urgency: 'standard',
        additionalFeatures: [],
        contactMethod: 'email',
        phoneNumber: '',
        preferredTime: '',
        specialRequests: '',
        paymentMethod: 'manual',
        paymentNotes: ''
      });
    } catch (error) {
      console.error('Error submitting order:', error);
      addNotification('Failed to submit order. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !service) return null;

  const serviceFeatures = additionalFeatures[service.category] || additionalFeatures.default;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden relative border border-gray-200 dark:border-gray-700"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 opacity-50" />
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-pink-400/10"
              animate={{ 
                background: [
                  'linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1), rgba(236, 72, 153, 0.1))',
                  'linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))',
                  'linear-gradient(225deg, rgba(147, 51, 234, 0.1), rgba(236, 72, 153, 0.1), rgba(59, 130, 246, 0.1))',
                  'linear-gradient(315deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1), rgba(236, 72, 153, 0.1))'
                ]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Header */}
            <div className="relative z-10 px-8 py-6 border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <motion.h2 
                    className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                  >
                    Purchase Service
                  </motion.h2>
                  <motion.p 
                    className="text-lg text-gray-700 dark:text-gray-300 mt-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    {service?.title}
                  </motion.p>
                </div>
                <motion.button
                  onClick={onClose}
                  className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all duration-300 group"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-6 h-6 text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>
              
              {/* Enhanced Progress Steps */}
              <motion.div 
                className="mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <span className="font-medium">Step {currentStep} of 4</span>
                  <span className="font-medium">{Math.round((currentStep / 4) * 100)}% Complete</span>
                </div>
                <div className="flex space-x-3">
                  {[1, 2, 3, 4].map((step) => (
                    <motion.div
                      key={step}
                      className={`flex-1 h-3 rounded-full relative overflow-hidden ${
                        step <= currentStep 
                          ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500' 
                          : 'bg-gray-200 dark:bg-gray-700'
                      }`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: step * 0.1, duration: 0.5 }}
                    >
                      {step <= currentStep && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent"
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Form Content */}
            <div className="relative z-10 p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -30, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="space-y-6"
                  >
                    <motion.h3 
                      className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.5 }}
                    >
                      Project Details
                    </motion.h3>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        Project Name *
                      </label>
                      <input
                        type="text"
                        value={formData.projectName}
                        onChange={(e) => handleInputChange('projectName', e.target.value)}
                        className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                        placeholder="Enter your project name"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        Project Description *
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        rows={4}
                        className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
                        placeholder="Describe your project in detail..."
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                        Specific Requirements
                      </label>
                      <textarea
                        value={formData.requirements}
                        onChange={(e) => handleInputChange('requirements', e.target.value)}
                        rows={3}
                        className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
                        placeholder="Any specific requirements or features you need..."
                      />
                    </motion.div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="space-y-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Timeline & Priority
                    </h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Preferred Timeline *
                      </label>
                      <input
                        type="text"
                        value={formData.timeline}
                        onChange={(e) => handleInputChange('timeline', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="e.g., 2 weeks, by end of month, ASAP"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Project Urgency *
                      </label>
                      <div className="space-y-2">
                        {urgencyOptions.map((option) => (
                          <label key={option.value} className="flex items-center p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                            <input
                              type="radio"
                              name="urgency"
                              value={option.value}
                              checked={formData.urgency === option.value}
                              onChange={(e) => handleInputChange('urgency', e.target.value)}
                              className="mr-3"
                            />
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 dark:text-white">{option.label}</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                Price multiplier: {option.multiplier}x
                              </div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Additional Features
                      </label>
                      <div className="space-y-2">
                        {serviceFeatures.map((feature) => (
                          <label key={feature.id} className="flex items-center p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                            <input
                              type="checkbox"
                              checked={formData.additionalFeatures.includes(feature.id)}
                              onChange={() => handleFeatureToggle(feature.id)}
                              className="mr-3"
                            />
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 dark:text-white">{feature.name}</div>
                              <div className="text-sm text-green-600 dark:text-green-400">+${feature.price}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="space-y-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Contact Information
                    </h3>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Preferred Contact Method *
                      </label>
                      <div className="space-y-2">
                        <label className="flex items-center p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                          <input
                            type="radio"
                            name="contactMethod"
                            value="email"
                            checked={formData.contactMethod === 'email'}
                            onChange={(e) => handleInputChange('contactMethod', e.target.value)}
                            className="mr-3"
                          />
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">Email</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">We'll contact you via email</div>
                          </div>
                        </label>
                        <label className="flex items-center p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                          <input
                            type="radio"
                            name="contactMethod"
                            value="phone"
                            checked={formData.contactMethod === 'phone'}
                            onChange={(e) => handleInputChange('contactMethod', e.target.value)}
                            className="mr-3"
                          />
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">Phone Call</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">We'll call you to discuss</div>
                          </div>
                        </label>
                      </div>
                    </div>

                    {formData.contactMethod === 'phone' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={formData.phoneNumber}
                          onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                          placeholder="Enter your phone number"
                        />
                      </motion.div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Preferred Contact Time
                      </label>
                      <input
                        type="text"
                        value={formData.preferredTime}
                        onChange={(e) => handleInputChange('preferredTime', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="e.g., 9 AM - 5 PM EST, Weekends only"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Special Requests
                      </label>
                      <textarea
                        value={formData.specialRequests}
                        onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Any special requests or additional information..."
                      />
                    </div>
                  </motion.div>
                )}

                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="space-y-6"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Order Summary & Payment
                    </h3>
                    
                    {/* Order Summary */}
                    <motion.div 
                      className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6 border border-gray-200 dark:border-gray-600"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      <h4 className="font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 text-lg">Order Summary</h4>
                      <div className="space-y-2 sm:space-y-3 text-sm sm:text-base">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 dark:text-gray-300">Base Price ({service.title}):</span>
                          <span className="font-semibold text-gray-900 dark:text-white">${service.price}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 dark:text-gray-300">Urgency Multiplier ({formData.urgency}):</span>
                          <span className="font-semibold text-blue-600 dark:text-blue-400">{urgencyOptions.find(opt => opt.value === formData.urgency)?.multiplier}x</span>
                        </div>
                        {formData.additionalFeatures.length > 0 && (
                          <div className="border-t border-gray-300 dark:border-gray-600 pt-2 sm:pt-3 mt-2 sm:mt-3">
                            <div className="font-semibold mb-2 text-gray-900 dark:text-white">Additional Features:</div>
                            {formData.additionalFeatures.map(featureId => {
                              const feature = serviceFeatures.find(f => f.id === featureId);
                              return (
                                <div key={featureId} className="flex justify-between ml-4 text-sm">
                                  <span className="text-gray-700 dark:text-gray-300">• {feature?.name}:</span>
                                  <span className="font-semibold text-green-600 dark:text-green-400">+${feature?.price}</span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                        <div className="border-t border-gray-300 dark:border-gray-600 pt-2 sm:pt-3 mt-2 sm:mt-3 font-bold text-lg sm:text-xl">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-900 dark:text-white">Total:</span>
                            <span className="text-blue-600 dark:text-blue-400 text-xl sm:text-2xl">${calculateTotalPrice()}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Payment Method */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Payment Method *
                      </label>
                      <motion.label 
                        className="flex items-center p-3 sm:p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="manual"
                          checked={formData.paymentMethod === 'manual'}
                          onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                          className="mr-3 w-4 h-4 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">Manual Payment</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">We'll send you payment instructions after order confirmation</div>
                        </div>
                      </motion.label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Payment Notes
                      </label>
                      <textarea
                        value={formData.paymentNotes}
                        onChange={(e) => handleInputChange('paymentNotes', e.target.value)}
                        rows={2}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        placeholder="Any payment-related notes or preferences..."
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="relative z-10 p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
              <div className="flex justify-between items-center gap-3">
                <motion.button
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all duration-200 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                  whileHover={{ scale: currentStep === 1 ? 1 : 1.05 }}
                  whileTap={{ scale: currentStep === 1 ? 1 : 0.95 }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Previous</span>
                </motion.button>
                
                {currentStep < 4 ? (
                  <motion.button
                    onClick={handleNext}
                    disabled={!isStepValid(currentStep)}
                    className="flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all duration-200 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                    whileHover={{ scale: !isStepValid(currentStep) ? 1 : 1.05 }}
                    whileTap={{ scale: !isStepValid(currentStep) ? 1 : 0.95 }}
                  >
                    <span>Next</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={handleSubmit}
                    disabled={!isStepValid(4) || loading}
                    className="flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all duration-200 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                    whileHover={{ scale: (!isStepValid(4) || loading) ? 1 : 1.05 }}
                    whileTap={{ scale: (!isStepValid(4) || loading) ? 1 : 0.95 }}
                  >
                    {loading && (
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                    <span>{loading ? 'Processing...' : 'Confirm Purchase'}</span>
                    {!loading && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServiceOrderForm;