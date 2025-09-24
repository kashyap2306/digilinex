import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  XMarkIcon, 
  CheckIcon, 
  ArrowRightIcon, 
  ArrowLeftIcon,
  UserIcon,
  PhoneIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';

const AffiliateSignupForm = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const { showNotification } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    platforms: [],
    experience: '',
    audience: '',
    promotionMethods: [],
    expectedEarnings: '',
    additionalInfo: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayToggle = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      showNotification('Please log in to submit your application', 'error');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'affiliateRequests'), {
        ...formData,
        userId: user.uid,
        userEmail: user.email,
        status: 'pending',
        submittedAt: serverTimestamp()
      });

      showNotification('Affiliate application submitted successfully!', 'success');
      onClose();
      setFormData({
        fullName: '',
        phoneNumber: '',
        platforms: [],
        experience: '',
        audience: '',
        promotionMethods: [],
        expectedEarnings: '',
        additionalInfo: ''
      });
      setCurrentStep(1);
    } catch (error) {
      console.error('Error submitting affiliate application:', error);
      showNotification('Failed to submit application. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.fullName.trim() && formData.phoneNumber.trim();
      case 2:
        return formData.platforms.length > 0;
      case 3:
        return formData.experience.trim() && formData.audience.trim();
      case 4:
        return formData.promotionMethods.length > 0 && formData.expectedEarnings.trim();
      default:
        return false;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/80 to-black/90 backdrop-blur-lg"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 40, rotateX: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 40, rotateX: 15 }}
          transition={{ 
            duration: 0.5, 
            ease: [0.25, 0.46, 0.45, 0.94],
            type: "spring",
            stiffness: 300,
            damping: 30
          }}
          className="relative w-full max-w-3xl bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 max-h-[95vh] overflow-hidden"
          style={{
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-5 dark:opacity-10">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 animate-pulse"></div>
          </div>
          
          {/* Content Container */}
          <div className="relative p-8 overflow-y-auto max-h-[95vh]">
            {/* Header */}
            <div className="flex items-start justify-between mb-10">
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
                    🚀 Affiliate Partner Program
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                    Join our exclusive affiliate program and start earning generous commissions today
                  </p>
                </motion.div>
              </div>
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="ml-4 p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300 group shadow-lg hover:shadow-xl"
              >
                <XMarkIcon className="w-6 h-6 text-gray-500 group-hover:text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-200" />
              </motion.button>
            </div>

            {/* Progress Steps */}
            <motion.div 
              className="flex items-center justify-between mb-12 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {[1, 2, 3, 4].map((step, index) => (
                <div key={step} className="flex items-center">
                  <motion.div
                    className={`
                      relative flex items-center justify-center w-12 h-12 rounded-2xl font-bold text-sm transition-all duration-300 shadow-lg
                      ${currentStep >= step
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-cyan-500/25'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      }
                    `}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {currentStep > step ? (
                      <CheckIcon className="w-6 h-6" />
                    ) : (
                      <span>{step}</span>
                    )}
                    
                    {/* Animated shimmer effect for active step */}
                    {currentStep === step && (
                      <motion.div
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: [-100, 100] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      />
                    )}
                  </motion.div>
                  
                  {/* Step Labels */}
                  <div className="ml-3 text-sm">
                    <div className={`font-medium ${currentStep >= step ? 'text-cyan-600 dark:text-cyan-400' : 'text-gray-500 dark:text-gray-400'}`}>
                      {step === 1 && 'Personal'}
                      {step === 2 && 'Platforms'}
                      {step === 3 && 'Experience'}
                      {step === 4 && 'Methods'}
                    </div>
                    <div className="text-xs text-gray-400">
                      {step === 1 && 'Basic Info'}
                      {step === 2 && 'Social Media'}
                      {step === 3 && 'Background'}
                      {step === 4 && 'Promotion'}
                    </div>
                  </div>
                  
                  {/* Progress Line */}
                  {index < 3 && (
                    <motion.div
                      className="flex-1 h-1 mx-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: currentStep > step ? '100%' : '0%' }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                      />
                    </motion.div>
                  )}
                </div>
              ))}
            </motion.div>

            {/* Form Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mb-8"
              >
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <UserIcon className="w-12 h-12 mx-auto text-cyan-400 mb-3" />
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Personal Information</h3>
                      <p className="text-gray-600 dark:text-gray-400">Let's start with your basic details</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Platforms */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <GlobeAltIcon className="w-12 h-12 mx-auto text-cyan-400 mb-3" />
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Social Media Platforms</h3>
                      <p className="text-gray-600 dark:text-gray-400">Select the platforms where you're active</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {['Instagram', 'YouTube', 'TikTok', 'Twitter', 'Facebook', 'LinkedIn', 'Blog/Website', 'Other'].map((platform) => (
                        <motion.button
                          key={platform}
                          onClick={() => handleArrayToggle('platforms', platform)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`
                            p-4 rounded-xl border-2 transition-all duration-200 text-left
                            ${formData.platforms.includes(platform)
                              ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-300'
                              : 'border-gray-300 dark:border-gray-600 hover:border-cyan-300 dark:hover:border-cyan-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{platform}</span>
                            {formData.platforms.includes(platform) && (
                              <CheckIcon className="w-5 h-5 text-cyan-500" />
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Experience */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <ChatBubbleLeftRightIcon className="w-12 h-12 mx-auto text-cyan-400 mb-3" />
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Experience & Audience</h3>
                      <p className="text-gray-600 dark:text-gray-400">Tell us about your marketing experience</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Marketing Experience *
                      </label>
                      <select
                        value={formData.experience}
                        onChange={(e) => handleInputChange('experience', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200"
                      >
                        <option value="">Select your experience level</option>
                        <option value="beginner">Beginner (0-1 years)</option>
                        <option value="intermediate">Intermediate (1-3 years)</option>
                        <option value="advanced">Advanced (3-5 years)</option>
                        <option value="expert">Expert (5+ years)</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Audience Size *
                      </label>
                      <select
                        value={formData.audience}
                        onChange={(e) => handleInputChange('audience', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200"
                      >
                        <option value="">Select your audience size</option>
                        <option value="small">Small (1K-10K followers)</option>
                        <option value="medium">Medium (10K-100K followers)</option>
                        <option value="large">Large (100K-1M followers)</option>
                        <option value="mega">Mega (1M+ followers)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 4: Promotion Methods */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <CurrencyDollarIcon className="w-12 h-12 mx-auto text-cyan-400 mb-3" />
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Promotion & Earnings</h3>
                      <p className="text-gray-600 dark:text-gray-400">How will you promote our services?</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Promotion Methods *
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Social Media Posts', 'Video Reviews', 'Blog Articles', 'Email Marketing', 'Paid Advertising', 'Word of Mouth'].map((method) => (
                          <motion.button
                            key={method}
                            onClick={() => handleArrayToggle('promotionMethods', method)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`
                              p-3 rounded-lg border-2 transition-all duration-200 text-sm
                              ${formData.promotionMethods.includes(method)
                                ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-300'
                                : 'border-gray-300 dark:border-gray-600 hover:border-cyan-300 dark:hover:border-cyan-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                              }
                            `}
                          >
                            <div className="flex items-center justify-between">
                              <span>{method}</span>
                              {formData.promotionMethods.includes(method) && (
                                <CheckIcon className="w-4 h-4 text-cyan-500" />
                              )}
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Expected Monthly Earnings *
                      </label>
                      <select
                        value={formData.expectedEarnings}
                        onChange={(e) => handleInputChange('expectedEarnings', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200"
                      >
                        <option value="">Select expected earnings</option>
                        <option value="100-500">$100 - $500</option>
                        <option value="500-1000">$500 - $1,000</option>
                        <option value="1000-2500">$1,000 - $2,500</option>
                        <option value="2500+">$2,500+</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Additional Information
                      </label>
                      <textarea
                        value={formData.additionalInfo}
                        onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200 resize-none"
                        placeholder="Tell us anything else that might be relevant to your application..."
                      />
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800">
                      <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2">💰 Commission Structure</h4>
                      <div className="text-sm text-green-700 dark:text-green-400 space-y-1">
                        <div>• Digital Services: <span className="text-green-400 font-semibold">25%</span></div>
                        <div>• Consulting Services: <span className="text-green-400 font-semibold">20%</span></div>
                        <div>• Premium Plans: <span className="text-green-400 font-semibold">30%</span></div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`
                  flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-200
                  ${currentStep === 1
                    ? 'opacity-50 cursor-not-allowed text-gray-400 dark:text-gray-500'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-gray-600'
                  }
                `}
              >
                <ArrowLeftIcon className="w-4 h-4" />
                <span>Previous</span>
              </button>

              {currentStep < 4 ? (
                <button
                  onClick={nextStep}
                  disabled={!isStepValid()}
                  className={`
                    flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-200 font-medium
                    ${isStepValid()
                      ? 'bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                      : 'opacity-50 cursor-not-allowed bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    }
                  `}
                >
                  <span>Next</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!isStepValid() || loading}
                  className={`
                    flex items-center space-x-2 px-8 py-3 rounded-xl transition-all duration-200 font-medium
                    ${isStepValid() && !loading
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                      : 'opacity-50 cursor-not-allowed bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    }
                  `}
                >
                  {loading && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  <span>{loading ? 'Submitting...' : 'Submit Application'}</span>
                  {!loading && <CheckIcon className="w-4 h-4" />}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AffiliateSignupForm;