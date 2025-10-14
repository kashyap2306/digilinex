import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  XMarkIcon,
  CloudArrowUpIcon,
  CalendarDaysIcon,
  CurrencyRupeeIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const ServiceRequestPopup = ({ isOpen, onClose, service }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: '',
    projectTitle: '',
    description: '',
    budget: '',
    timeline: '',
    priority: 'medium',
    category: '',
    features: [],
    files: [],
    contactMethod: 'email',
    additionalNotes: '',
    clientName: '',
    clientEmail: '',
    clientPhone: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const serviceTypes = [
    { id: 'web-dev', name: 'Web Development', fields: ['framework', 'pages', 'features', 'responsive'] },
    { id: 'logo-design', name: 'Logo Design', fields: ['style', 'colors', 'formats', 'revisions'] },
    { id: 'seo', name: 'SEO Optimization', fields: ['keywords', 'pages', 'duration', 'reporting'] },
    { id: 'content', name: 'Content Writing', fields: ['wordCount', 'tone', 'keywords', 'research'] },
    { id: 'social-media', name: 'Social Media Marketing', fields: ['platforms', 'posts', 'duration', 'analytics'] },
    { id: 'mobile-app', name: 'Mobile App Development', fields: ['platform', 'features', 'design', 'backend'] }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low Priority', color: 'text-green-400', bg: 'bg-green-500/20' },
    { value: 'medium', label: 'Medium Priority', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
    { value: 'high', label: 'High Priority', color: 'text-orange-400', bg: 'bg-orange-500/20' },
    { value: 'urgent', label: 'Urgent', color: 'text-red-400', bg: 'bg-red-500/20' }
  ];

  const totalSteps = 3;

  useEffect(() => {
    if (service) {
      setFormData(prev => ({
        ...prev,
        serviceType: service.id || '',
        category: service.category || ''
      }));
    }
  }, [service]);

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.serviceType) newErrors.serviceType = 'Service type is required';
        if (!formData.projectTitle) newErrors.projectTitle = 'Project title is required';
        if (!formData.description) newErrors.description = 'Description is required';
        break;
      case 2:
        if (!formData.budget) newErrors.budget = 'Budget is required';
        if (!formData.timeline) newErrors.timeline = 'Timeline is required';
        break;
      case 3:
        if (!formData.clientName) newErrors.clientName = 'Client name is required';
        if (!formData.clientEmail) newErrors.clientEmail = 'Client email is required';
        if (formData.clientEmail && !/\S+@\S+\.\S+/.test(formData.clientEmail)) {
          newErrors.clientEmail = 'Invalid email format';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        onClose();
        resetForm();
      }, 2000);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      serviceType: '',
      projectTitle: '',
      description: '',
      budget: '',
      timeline: '',
      priority: 'medium',
      category: '',
      features: [],
      files: [],
      contactMethod: 'email',
      additionalNotes: '',
      clientName: '',
      clientEmail: '',
      clientPhone: ''
    });
    setCurrentStep(1);
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (files) => {
    const fileArray = Array.from(files);
    setFormData(prev => ({ ...prev, files: [...prev.files, ...fileArray] }));
  };

  const removeFile = (index) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-3">
                Service Type *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {serviceTypes.map((type) => (
                  <motion.button
                    key={type.id}
                    type="button"
                    onClick={() => handleInputChange('serviceType', type.id)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                      formData.serviceType === type.id
                        ? 'border-blue-500 bg-blue-500/20 text-white'
                        : 'border-gray-600 bg-gray-700/30 text-gray-300 hover:border-gray-500'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="font-medium">{type.name}</span>
                  </motion.button>
                ))}
              </div>
              {errors.serviceType && (
                <p className="text-red-400 text-sm mt-2">{errors.serviceType}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Project Title *
              </label>
              <input
                type="text"
                value={formData.projectTitle}
                onChange={(e) => handleInputChange('projectTitle', e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Enter your project title"
              />
              {errors.projectTitle && (
                <p className="text-red-400 text-sm mt-2">{errors.projectTitle}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Project Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Describe your project requirements in detail..."
              />
              {errors.description && (
                <p className="text-red-400 text-sm mt-2">{errors.description}</p>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Budget Range *
                </label>
                <div className="relative">
                  <CurrencyRupeeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="">Select budget</option>
                    <option value="5000-15000">₹5,000 - ₹15,000</option>
                    <option value="15000-30000">₹15,000 - ₹30,000</option>
                    <option value="30000-50000">₹30,000 - ₹50,000</option>
                    <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                    <option value="100000+">₹1,00,000+</option>
                  </select>
                </div>
                {errors.budget && (
                  <p className="text-red-400 text-sm mt-2">{errors.budget}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Timeline *
                </label>
                <div className="relative">
                  <CalendarDaysIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={formData.timeline}
                    onChange={(e) => handleInputChange('timeline', e.target.value)}
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="">Select timeline</option>
                    <option value="1-3-days">1-3 days</option>
                    <option value="1-week">1 week</option>
                    <option value="2-weeks">2 weeks</option>
                    <option value="1-month">1 month</option>
                    <option value="2-3-months">2-3 months</option>
                    <option value="3-months+">3+ months</option>
                  </select>
                </div>
                {errors.timeline && (
                  <p className="text-red-400 text-sm mt-2">{errors.timeline}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-3">
                Priority Level
              </label>
              <div className="grid grid-cols-2 gap-3">
                {priorityOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    type="button"
                    onClick={() => handleInputChange('priority', option.value)}
                    className={`p-3 rounded-lg border transition-all duration-300 ${
                      formData.priority === option.value
                        ? `border-blue-500 ${option.bg}`
                        : 'border-gray-600 bg-gray-700/30 hover:border-gray-500'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className={formData.priority === option.value ? option.color : 'text-gray-300'}>
                      {option.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                File Attachments (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-gray-500 transition-colors">
                <CloudArrowUpIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-400 mb-2">Drag and drop files here, or click to browse</p>
                <input
                  type="file"
                  multiple
                  onChange={(e) => handleFileUpload(e.target.files)}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg cursor-pointer transition-colors"
                >
                  Choose Files
                </label>
              </div>
              {formData.files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {formData.files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-700/30 rounded-lg p-3">
                      <span className="text-gray-300 text-sm">{file.name}</span>
                      <button
                        onClick={() => removeFile(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <XMarkIcon className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Client Name *
              </label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => handleInputChange('clientName', e.target.value)}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Enter client name"
              />
              {errors.clientName && (
                <p className="text-red-400 text-sm mt-2">{errors.clientName}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => handleInputChange('clientEmail', e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="client@example.com"
                />
                {errors.clientEmail && (
                  <p className="text-red-400 text-sm mt-2">{errors.clientEmail}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  value={formData.clientPhone}
                  onChange={(e) => handleInputChange('clientPhone', e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Preferred Contact Method
              </label>
              <div className="flex space-x-4">
                {['email', 'phone', 'whatsapp'].map((method) => (
                  <label key={method} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="contactMethod"
                      value={method}
                      checked={formData.contactMethod === method}
                      onChange={(e) => handleInputChange('contactMethod', e.target.value)}
                      className="text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-gray-300 capitalize">{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                value={formData.additionalNotes}
                onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                rows={3}
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Any additional requirements or special instructions..."
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl bg-gray-800/95 backdrop-blur-xl rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
            <div>
              <h2 className="text-2xl font-bold text-white">Service Request</h2>
              <p className="text-gray-400 mt-1">
                Step {currentStep} of {totalSteps} - {
                  currentStep === 1 ? 'Project Details' :
                  currentStep === 2 ? 'Budget & Timeline' :
                  'Contact Information'
                }
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 text-gray-400 hover:text-white transition-colors"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="px-6 py-4 bg-gray-700/30">
            <div className="flex items-center space-x-2">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div key={i} className="flex-1">
                  <div className={`h-2 rounded-full transition-all duration-300 ${
                    i + 1 <= currentStep ? 'bg-blue-500' : 'bg-gray-600'
                  }`} />
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {submitSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircleIcon className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Request Submitted!</h3>
                <p className="text-gray-400">Your service request has been submitted successfully. We'll get back to you soon.</p>
              </motion.div>
            ) : (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderStepContent()}
              </motion.div>
            )}
          </div>

          {/* Footer */}
          {!submitSuccess && (
            <div className="flex items-center justify-between p-6 border-t border-gray-700/50 bg-gray-700/20">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="px-6 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500 text-white transition-colors"
              >
                Previous
              </button>

              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="px-6 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 text-white transition-colors"
                >
                  Cancel
                </button>
                
                {currentStep === totalSteps ? (
                  <motion.button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 text-white transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Request'}
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={handleNext}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Next
                  </motion.button>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ServiceRequestPopup;