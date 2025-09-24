import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  XMarkIcon, 
  UserIcon, 
  EnvelopeIcon, 
  TagIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../contexts/AuthContext';

const AffiliateProgramPopup = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: user?.email || '',
    referralCode: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [submitMessage, setSubmitMessage] = useState('');

  // Validate email format
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Referral code is optional, but if provided, should be at least 3 characters
    if (formData.referralCode.trim() && formData.referralCode.trim().length < 3) {
      newErrors.referralCode = 'Referral code must be at least 3 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Submit to Firebase
      await addDoc(collection(db, 'affiliateRequests'), {
        name: formData.name.trim(),
        email: formData.email.trim(),
        referralCode: formData.referralCode.trim() || null,
        userId: user?.uid || null,
        status: 'pending',
        submittedAt: serverTimestamp()
      });

      setSubmitStatus('success');
      setSubmitMessage('Your affiliate application has been submitted successfully! We\'ll review it and get back to you soon.');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: user?.email || '',
          referralCode: ''
        });
        setSubmitStatus(null);
        onClose();
      }, 2000);

    } catch (error) {
      console.error('Error submitting affiliate application:', error);
      setSubmitStatus('error');
      setSubmitMessage('Failed to submit your application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle close
  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        name: '',
        email: user?.email || '',
        referralCode: ''
      });
      setErrors({});
      setSubmitStatus(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
        />
        
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ 
            duration: 0.3,
            type: "spring",
            stiffness: 300,
            damping: 30
          }}
          className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative p-6 pb-4 bg-gradient-to-br from-cyan-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  Join Affiliate Program
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Start earning commissions by promoting our services
                </p>
              </div>
              <motion.button
                onClick={handleClose}
                disabled={isSubmitting}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <XMarkIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </motion.button>
            </div>
          </div>

          {/* Form */}
          <div className="p-6">
            {submitStatus && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-4 p-4 rounded-xl flex items-start space-x-3 ${
                  submitStatus === 'success' 
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
                    : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                }`}
              >
                {submitStatus === 'success' ? (
                  <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <ExclamationCircleIcon className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                )}
                <p className={`text-sm ${
                  submitStatus === 'success' 
                    ? 'text-green-700 dark:text-green-300' 
                    : 'text-red-700 dark:text-red-300'
                }`}>
                  {submitMessage}
                </p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="relative">
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`peer w-full px-4 py-3 pl-12 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.name 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 dark:border-gray-600 focus:ring-cyan-500 focus:border-cyan-500'
                    }`}
                    placeholder="Full Name"
                    disabled={isSubmitting}
                  />
                  <UserIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                    errors.name 
                      ? 'text-red-400' 
                      : 'text-gray-400 peer-focus:text-cyan-500'
                  }`} />
                  <label
                    htmlFor="name"
                    className={`absolute left-12 top-1/2 transform -translate-y-1/2 transition-all duration-200 pointer-events-none ${
                      formData.name || errors.name
                        ? 'text-xs -top-2 left-3 bg-white dark:bg-gray-800 px-2 text-cyan-600 dark:text-cyan-400'
                        : 'text-gray-500 dark:text-gray-400 peer-focus:text-xs peer-focus:-top-2 peer-focus:left-3 peer-focus:bg-white dark:peer-focus:bg-gray-800 peer-focus:px-2 peer-focus:text-cyan-600 dark:peer-focus:text-cyan-400'
                    }`}
                  >
                    Full Name *
                  </label>
                </div>
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-600 dark:text-red-400"
                  >
                    {errors.name}
                  </motion.p>
                )}
              </div>

              {/* Email Field */}
              <div className="relative">
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`peer w-full px-4 py-3 pl-12 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.email 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 dark:border-gray-600 focus:ring-cyan-500 focus:border-cyan-500'
                    }`}
                    placeholder="Email Address"
                    disabled={isSubmitting}
                  />
                  <EnvelopeIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                    errors.email 
                      ? 'text-red-400' 
                      : 'text-gray-400 peer-focus:text-cyan-500'
                  }`} />
                  <label
                    htmlFor="email"
                    className={`absolute left-12 top-1/2 transform -translate-y-1/2 transition-all duration-200 pointer-events-none ${
                      formData.email || errors.email
                        ? 'text-xs -top-2 left-3 bg-white dark:bg-gray-800 px-2 text-cyan-600 dark:text-cyan-400'
                        : 'text-gray-500 dark:text-gray-400 peer-focus:text-xs peer-focus:-top-2 peer-focus:left-3 peer-focus:bg-white dark:peer-focus:bg-gray-800 peer-focus:px-2 peer-focus:text-cyan-600 dark:peer-focus:text-cyan-400'
                    }`}
                  >
                    Email Address *
                  </label>
                </div>
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-600 dark:text-red-400"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </div>

              {/* Referral Code Field */}
              <div className="relative">
                <div className="relative">
                  <input
                    type="text"
                    id="referralCode"
                    value={formData.referralCode}
                    onChange={(e) => handleInputChange('referralCode', e.target.value)}
                    className={`peer w-full px-4 py-3 pl-12 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.referralCode 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 dark:border-gray-600 focus:ring-cyan-500 focus:border-cyan-500'
                    }`}
                    placeholder="Referral Code"
                    disabled={isSubmitting}
                  />
                  <TagIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                    errors.referralCode 
                      ? 'text-red-400' 
                      : 'text-gray-400 peer-focus:text-cyan-500'
                  }`} />
                  <label
                    htmlFor="referralCode"
                    className={`absolute left-12 top-1/2 transform -translate-y-1/2 transition-all duration-200 pointer-events-none ${
                      formData.referralCode || errors.referralCode
                        ? 'text-xs -top-2 left-3 bg-white dark:bg-gray-800 px-2 text-cyan-600 dark:text-cyan-400'
                        : 'text-gray-500 dark:text-gray-400 peer-focus:text-xs peer-focus:-top-2 peer-focus:left-3 peer-focus:bg-white dark:peer-focus:bg-gray-800 peer-focus:px-2 peer-focus:text-cyan-600 dark:peer-focus:text-cyan-400'
                    }`}
                  >
                    Referral Code (Optional)
                  </label>
                </div>
                {errors.referralCode && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-red-600 dark:text-red-400"
                  >
                    {errors.referralCode}
                  </motion.p>
                )}
              </div>

              {/* Commission Info */}
              <div className="bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-900/20 dark:to-purple-900/20 p-4 rounded-xl border border-cyan-200/50 dark:border-cyan-800/50">
                <h4 className="font-semibold text-cyan-800 dark:text-cyan-300 mb-2 text-sm">💰 Commission Structure</h4>
                <div className="text-xs text-cyan-700 dark:text-cyan-400 space-y-1">
                  <div>• Digital Services: <span className="font-semibold">25%</span></div>
                  <div>• Consulting Services: <span className="font-semibold">20%</span></div>
                  <div>• Premium Plans: <span className="font-semibold">30%</span></div>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting || submitStatus === 'success'}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed ${
                  isSubmitting 
                    ? 'bg-gray-400 dark:bg-gray-600' 
                    : 'bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Submitting...</span>
                  </div>
                ) : (
                  'Join Affiliate Program'
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AffiliateProgramPopup;