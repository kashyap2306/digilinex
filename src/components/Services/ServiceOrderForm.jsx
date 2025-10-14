import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { serviceFormConfigs } from '../../data/serviceFormConfigs';
import { useNavigate } from 'react-router-dom';

const ServiceOrderForm = ({ isOpen, onClose, service }) => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();

  const formConfig = useMemo(() => {
    const key = service?.id || 'general';
    return serviceFormConfigs[key] || serviceFormConfigs.general;
  }, [service]);

  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const maxSteps = formConfig.steps.length;

  const isStepValid = (step) => {
    const stepDef = formConfig.steps[step - 1];
    if (!stepDef) return false;
    if (stepDef.id === maxSteps) return true; // confirmation step
    return (stepDef.fields || []).every((f) => {
      if (!f.required) return true;
      const val = formData[f.key];
      if (f.type === 'yesno') return typeof val === 'boolean';
      if (f.type === 'checkbox') return Array.isArray(val) && val.length > 0;
      return val !== undefined && String(val).trim().length > 0;
    });
  };

  const handleNext = () => {
    if (isStepValid(currentStep) && currentStep < maxSteps) setCurrentStep((s) => s + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    if (!currentUser || !service) return;
    if (!isStepValid(currentStep)) return;
    setLoading(true);
    try {
      const orderData = {
        userId: currentUser.uid,
        serviceName: service?.name || service?.title || 'Service',
        formData: formData,
        status: 'pending',
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'orders'), orderData);
      // Success UI animation
      setShowSuccess(true);
      addNotification('Order Successful', 'success');
      setTimeout(() => {
        setShowSuccess(false);
        onClose?.();
        setCurrentStep(1);
        setFormData({});
        navigate('/dashboard/orders');
      }, 1200);
    } catch (e) {
      console.error('Error submitting order:', e);
      addNotification('Failed to submit order. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const renderField = (f) => {
    const commonInput = {
      className:
        'w-full px-4 py-3 border-2 border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-gray-800 text-gray-100',
      value:
        f.type === 'yesno'
          ? formData[f.key] === true
            ? 'yes'
            : formData[f.key] === false
            ? 'no'
            : ''
          : f.type === 'number'
          ? formData[f.key] ?? ''
          : formData[f.key] ?? '',
      onChange: (e) => setFormData((prev) => ({ ...prev, [f.key]: e.target.value })),
    };

    if (f.type === 'radio') {
      return (
        <div key={f.key}>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {f.label}
            {f.required ? ' *' : ''}
          </label>
          <div className="space-y-2">
            {f.options.map((opt) => (
              <label
                key={opt.value}
                className="flex items-center p-3 border-2 border-gray-600 rounded-xl cursor-pointer hover:bg-gray-800 transition-all duration-200"
              >
                <input
                  type="radio"
                  name={f.key}
                  value={opt.value}
                  checked={formData[f.key] === opt.value}
                  onChange={(e) => setFormData((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  className="mr-3 w-4 h-4 text-blue-600"
                />
                <span className="text-gray-100">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      );
    }

    if (f.type === 'select') {
      return (
        <div key={f.key}>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {f.label}
            {f.required ? ' *' : ''}
          </label>
          <select {...commonInput}>
            <option value="">Select...</option>
            {f.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );
    }

    if (f.type === 'textarea') {
      return (
        <div key={f.key}>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {f.label}
            {f.required ? ' *' : ''}
          </label>
          <textarea {...commonInput} rows={3} />
        </div>
      );
    }

    if (f.type === 'yesno') {
      return (
        <div key={f.key}>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {f.label}
            {f.required ? ' *' : ''}
          </label>
          <div className="space-y-2">
            {['yes', 'no'].map((yn) => (
              <label
                key={yn}
                className="flex items-center p-3 border-2 border-gray-600 rounded-xl cursor-pointer hover:bg-gray-800 transition-all duration-200"
              >
                <input
                  type="radio"
                  name={f.key}
                  value={yn}
                  checked={(formData[f.key] === true && yn === 'yes') || (formData[f.key] === false && yn === 'no')}
                  onChange={(e) => setFormData((prev) => ({ ...prev, [f.key]: e.target.value === 'yes' }))}
                  className="mr-3 w-4 h-4 text-blue-600"
                />
                <span className="text-gray-100">{yn === 'yes' ? 'Yes' : 'No'}</span>
              </label>
            ))}
          </div>
        </div>
      );
    }

    if (f.type === 'checkbox') {
      const arr = Array.isArray(formData[f.key]) ? formData[f.key] : [];
      return (
        <div key={f.key}>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {f.label}
            {f.required ? ' *' : ''}
          </label>
          <div className="space-y-2">
            {f.options.map((opt) => (
              <label
                key={opt.value}
                className="flex items-center p-3 border-2 border-gray-600 rounded-xl cursor-pointer hover:bg-gray-800 transition-all duration-200"
              >
                <input
                  type="checkbox"
                  value={opt.value}
                  checked={arr.includes(opt.value)}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setFormData((prev) => {
                      const prevArr = Array.isArray(prev[f.key]) ? prev[f.key] : [];
                      const nextArr = checked
                        ? [...prevArr, opt.value]
                        : prevArr.filter((v) => v !== opt.value);
                      return { ...prev, [f.key]: nextArr };
                    });
                  }}
                  className="mr-3 w-4 h-4 text-blue-600"
                />
                <span className="text-gray-100">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      );
    }

    // text/email/tel/number
    return (
      <div key={f.key}>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {f.label}
          {f.required ? ' *' : ''}
        </label>
        <input type={f.type || 'text'} {...commonInput} />
      </div>
    );
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-3xl mx-4 sm:mx-auto rounded-2xl shadow-xl overflow-hidden"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
            >
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />

              {/* Header */}
              <div className="relative z-10 p-6 sm:p-8 border-b border-gray-700">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                      {service?.name || service?.title || 'Service Inquiry'}
                    </h2>
                    <p className="mt-1 text-sm text-gray-400">
                      Please fill the steps to submit your request.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="p-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Progress */}
                <motion.div
                  className="mt-6"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                    <span className="font-medium">Step {currentStep} of {maxSteps}</span>
                    <span className="font-medium">{Math.round((currentStep / maxSteps) * 100)}% Complete</span>
                  </div>
                  <div className="flex space-x-2">
                    {Array.from({ length: maxSteps }, (_, i) => i + 1).map((step) => (
                      <motion.div
                        key={step}
                        className={`flex-1 h-2 rounded-full relative overflow-hidden ${
                          step <= currentStep ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500' : 'bg-gray-700'
                        }`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                      >
                        {step <= currentStep && (
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                          />
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 sm:p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
                <AnimatePresence mode="wait">
                  {formConfig.steps.map((stepDef) => (
                    currentStep === stepDef.id && (
                      <motion.div
                        key={`step-${stepDef.id}`}
                        initial={{ x: 16, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -16, opacity: 0 }}
                        className="space-y-6"
                      >
                        <h3 className="text-lg font-semibold text-gray-100 mb-2">{stepDef.title}</h3>
                        {stepDef.id !== maxSteps ? (
                          <div className="space-y-4">
                            {(stepDef.fields || []).map((f) => renderField(f))}
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-600">
                              <h4 className="font-bold text-gray-100 mb-4">Summary</h4>
                              <div className="space-y-2 text-sm">
                                {Object.entries(formData).map(([k, v]) => (
                                  <div key={k} className="flex justify-between">
                                    <span className="text-gray-300">{k}</span>
                                    <span className="text-gray-100 font-medium truncate max-w-[60%] text-right">
                                      {Array.isArray(v)
                                        ? v.join(', ')
                                        : typeof v === 'boolean'
                                        ? v ? 'Yes' : 'No'
                                        : String(v)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center text-green-400">
                              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              <span>All set! Submit your request.</span>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="relative z-10 p-4 sm:p-6 border-t border-gray-700 bg-black/50 backdrop-blur-sm">
                <div className="flex justify-between items-center gap-3">
                  <motion.button
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className="flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all duration-200 border border-gray-600 hover:bg-gray-800 text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                    whileHover={{ scale: currentStep === 1 ? 1 : 1.05 }}
                    whileTap={{ scale: currentStep === 1 ? 1 : 0.95 }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Previous</span>
                  </motion.button>

                  {currentStep < maxSteps ? (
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
                      disabled={!isStepValid(currentStep) || loading}
                      className="flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all duration-200 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                      whileHover={{ scale: (!isStepValid(currentStep) || loading) ? 1 : 1.05 }}
                      whileTap={{ scale: (!isStepValid(currentStep) || loading) ? 1 : 0.95 }}
                    >
                      {loading && (
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      )}
                      <span>{loading ? 'Processing...' : 'Submit Request'}</span>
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
    </>
  );
};

export default ServiceOrderForm;