import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { doc, getDoc, setDoc, serverTimestamp, collection, query, where, getDocs } from 'firebase/firestore';
import AnimatedButton from '../components/AnimatedButton';
import LoadingSpinner from '../components/LoadingSpinner';
import { useApp } from '../contexts/AppContext';
import { motion } from 'framer-motion';

const PhoneLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addNotification } = useApp();

  const refFromUrl = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return (params.get('ref') || '').toUpperCase();
  }, [location.search]);

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('enter'); // 'enter' or 'sent'
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const recaptchaRef = useRef(null);
  const confirmationResultRef = useRef(null);

  useEffect(() => {
    // Initialize reCAPTCHA Verifier
    const initializeRecaptcha = () => {
      try {
        if (!window.recaptchaVerifier) {
          window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
            size: 'invisible',
            callback: (response) => {
              console.log('reCAPTCHA solved');
            },
            'expired-callback': () => {
              addNotification('reCAPTCHA expired, please try again.', 'warning');
            }
          });
        }
        recaptchaRef.current = window.recaptchaVerifier;
      } catch (error) {
        console.error('reCAPTCHA initialization error:', error);
        addNotification('Failed to initialize reCAPTCHA. Please refresh the page.', 'error');
      }
    };

    // Delay initialization to ensure DOM is ready
    const timer = setTimeout(initializeRecaptcha, 1000);
    
    return () => {
      clearTimeout(timer);
      // Clean up reCAPTCHA on unmount
      if (window.recaptchaVerifier) {
        try {
          window.recaptchaVerifier.clear();
        } catch (error) {
          console.warn('Error clearing reCAPTCHA:', error);
        }
        delete window.recaptchaVerifier;
      }
    };
  }, [addNotification]);

  const sendOtp = async () => {
    setError('');
    if (!phone || !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im.test(phone)) {
      addNotification('Please enter a valid phone number including country code.', 'error');
      return;
    }

    try {
      setIsLoading(true);
      
      // Ensure reCAPTCHA is ready
      if (!recaptchaRef.current) {
        addNotification('reCAPTCHA not ready. Please wait a moment and try again.', 'error');
        return;
      }

      const appVerifier = recaptchaRef.current;
      confirmationResultRef.current = await signInWithPhoneNumber(auth, phone, appVerifier);
      setStep('sent');
      addNotification('OTP sent to your phone!', 'success');
    } catch (e) {
      console.error('Error sending OTP:', e);
      
      let errorMessage = 'Failed to send OTP. Please try again.';
      
      if (e.code === 'auth/invalid-phone-number') {
        errorMessage = 'Invalid phone number format. Please include country code.';
      } else if (e.code === 'auth/too-many-requests') {
        errorMessage = 'Too many requests. Please try again later.';
      } else if (e.code === 'auth/captcha-check-failed') {
        errorMessage = 'reCAPTCHA verification failed. Please try again.';
      } else if (e.message) {
        errorMessage = e.message;
      }
      
      addNotification(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async () => {
    setError('');
    if (!otp) {
      addNotification('Please enter the OTP.', 'error');
      return;
    }

    if (!confirmationResultRef.current) {
      addNotification('OTP session expired. Please request a new OTP.', 'error');
      setStep('enter');
      return;
    }

    try {
      setIsLoading(true);
      const result = await confirmationResultRef.current.confirm(otp);
      const user = result.user;
      const userRef = doc(db, 'users', user.uid);
      const snap = await getDoc(userRef);

      if (!snap.exists()) {
        const generateReferralCode = () => `DLX${Math.floor(10000 + Math.random() * 90000)}`;
        await setDoc(userRef, {
          uid: user.uid,
          fullName: user.displayName || '',
          email: user.email || '',
          phone: user.phoneNumber || phone,
          referralCode: generateReferralCode(),
          level: 'beginner',
          walletBalance: 0,
          totalEarnings: 0,
          totalSpent: 0,
          referralCount: 0,
          status: 'active',
          isVerified: true, // Phone verification means user is verified
          avatar: user.photoURL || '',
          bio: '',
          location: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
          authMethod: 'phone',
        });
      } else {
        // Update existing user
        await setDoc(userRef, { 
          lastLoginAt: serverTimestamp(),
          isVerified: true 
        }, { merge: true });
      }

      if (refFromUrl) {
        const usersCol = collection(db, 'users');
        const q = query(usersCol, where('referralCode', '==', refFromUrl));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const referrerUid = snap.docs[0].id;
          await setDoc(userRef, { referredBy: referrerUid }, { merge: true });
        }
      }
      
      addNotification('Phone number verified successfully!', 'success');
      navigate('/dashboard');
    } catch (e) {
      console.error('Error verifying OTP:', e);
      
      let errorMessage = 'Failed to verify OTP. Please try again.';
      
      if (e.code === 'auth/invalid-verification-code') {
        errorMessage = 'Invalid OTP. Please check and try again.';
      } else if (e.code === 'auth/code-expired') {
        errorMessage = 'OTP expired. Please request a new one.';
        setStep('enter');
      } else if (e.message) {
        errorMessage = e.message;
      }
      
      addNotification(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Phone Login</h1>
          <p className="text-gray-300">Securely sign in with your phone number</p>
        </div>

        {/* Card */}
        <div className="backdrop-blur-xl bg-gray-800/70 border border-gray-700 rounded-2xl p-8 shadow-xl">
          <div id="recaptcha-container" className="mb-4" />

          {step === 'enter' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div>
                <label htmlFor="phone-input" className="block text-sm font-medium mb-2 text-gray-200">
                  Phone Number
                </label>
                <input
                  id="phone-input"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555 123 4567"
                  className="w-full px-4 py-3 rounded-xl border transition-all duration-300 bg-white/90 backdrop-blur-sm border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white"
                />
                <p className="mt-1 text-xs text-gray-400">Include country code (e.g., +1 for US)</p>
              </div>
              
              <AnimatedButton
                onClick={sendOtp}
                variant="primary"
                size="lg"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                disabled={isLoading || !phone}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <LoadingSpinner size="sm" />
                    <span>Sending OTP...</span>
                  </div>
                ) : (
                  'Send OTP'
                )}
              </AnimatedButton>
            </motion.div>
          )}

          {step === 'sent' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div>
                <label htmlFor="otp-input" className="block text-sm font-medium mb-2 text-gray-200">
                  Enter OTP
                </label>
                <input
                  id="otp-input"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter the 6-digit code"
                  maxLength="6"
                  className="w-full px-4 py-3 rounded-xl border transition-all duration-300 bg-white/90 backdrop-blur-sm border-gray-300 text-gray-900 placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:bg-white text-center text-lg tracking-widest"
                />
                <p className="mt-1 text-xs text-gray-400">Check your SMS for the verification code</p>
              </div>
              
              <AnimatedButton
                onClick={verifyOtp}
                variant="primary"
                size="lg"
                className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                disabled={isLoading || !otp || otp.length < 6}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <LoadingSpinner size="sm" />
                    <span>Verifying...</span>
                  </div>
                ) : (
                  'Verify OTP'
                )}
              </AnimatedButton>
              
              <button
                onClick={() => {
                  setStep('enter');
                  setOtp('');
                  setIsLoading(false);
                }}
                className="w-full px-4 py-2 rounded-xl border border-gray-600 text-gray-300 hover:bg-gray-700/50 hover:text-white transition-all duration-300 shadow-sm"
              >
                Resend OTP
              </button>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20"
            >
              <p className="text-sm text-red-400 text-center">{error}</p>
            </motion.div>
          )}

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              ← Back to Login Options
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PhoneLogin;