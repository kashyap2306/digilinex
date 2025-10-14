import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import AnimatedButton from '../AnimatedButton';
import LoadingSpinner from '../LoadingSpinner';
import { db } from '../../firebase/config';
import { collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, where } from 'firebase/firestore';
import { isValidReferralCode } from '../../utils/referralUtils';
import ReferralModal from '../Popups/ReferralModal';
import PhoneOtpModal from '../Popups/PhoneOtpModal';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useSignMessage } from 'wagmi';

const SignupForm = () => {
  const { signup, signupWithGoogle } = useAuth();
  const { addNotification } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    referralCode: '',
    agreeToTerms: false
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const location = useLocation();
  const { address, isConnected } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const [showReferral, setShowReferral] = useState(false);
  const [authedUserId, setAuthedUserId] = useState('');
  const [showPhoneOtp, setShowPhoneOtp] = useState(false);

  const refFromUrl = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return (params.get('ref') || '').toUpperCase();
  }, [location.search]);

  // Prefill referral code from URL query param `ref`
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const ref = params.get('ref');
    if (ref) {
      setFormData(prev => ({ ...prev, referralCode: ref.toUpperCase() }));
    }
  }, [location.search]);

  // Real-time validation
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'name':
        if (!value.trim()) {
          newErrors.name = 'Name is required';
        } else if (value.trim().length < 2) {
          newErrors.name = 'Name must be at least 2 characters';
        } else {
          delete newErrors.name;
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
          newErrors.email = 'Email is required';
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else {
          delete newErrors.email;
        }
        break;

      case 'phone':
        const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
        if (value && !phoneRegex.test(value.replace(/\s/g, ''))) {
          newErrors.phone = 'Please enter a valid phone number';
        } else {
          delete newErrors.phone;
        }
        break;

      case 'password':
        if (!value) {
          newErrors.password = 'Password is required';
        } else if (value.length < 8) {
          newErrors.password = 'Password must be at least 8 characters';
        } else {
          delete newErrors.password;
        }
        
        // Calculate password strength with special characters
        let strength = 0;
        if (value.length >= 8) strength += 20;
        if (/[a-z]/.test(value)) strength += 20;
        if (/[A-Z]/.test(value)) strength += 20;
        if (/[0-9]/.test(value)) strength += 20;
        if (/[!@#$%^&*(),.?":{}|<>]/.test(value)) strength += 20;
        setPasswordStrength(strength);
        break;

      case 'confirmPassword':
        if (!value) {
          newErrors.confirmPassword = 'Please confirm your password';
        } else if (value !== formData.password) {
          newErrors.confirmPassword = 'Passwords do not match';
        } else {
          delete newErrors.confirmPassword;
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: fieldValue
    }));

    if (name !== 'agreeToTerms') {
      validateField(name, fieldValue);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    Object.keys(formData).forEach(key => {
      if (key !== 'agreeToTerms' && key !== 'referralCode') {
        validateField(key, formData[key]);
      }
    });

    if (Object.keys(errors).length > 0) {
      addNotification('Please fix the errors before submitting', 'error');
      return;
    }

    if (!formData.agreeToTerms) {
      addNotification('Please agree to the terms and conditions', 'error');
      return;
    }

    try {
      setIsLoading(true);
      
      // Log email and password for debugging
      console.log('Signup attempt:', { 
        email: formData.email, 
        password: formData.password,
        name: formData.name 
      });
      
      // Resolve referral code to referrer UID if provided
      let referredByUid = '';
      if (formData.referralCode) {
        const code = formData.referralCode.trim().toUpperCase();
        if (!isValidReferralCode(code)) {
          throw new Error('Invalid referral code format.');
        }
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('referralCode', '==', code));
        const snap = await getDocs(q);
        if (snap.empty) {
          throw new Error('Referral code not found.');
        }
        // Use the first matching referrer
        referredByUid = snap.docs[0].id;
      }

      // Use AuthContext signup function
      const result = await signup(formData.email, formData.password, {
        fullName: formData.name,
        phone: formData.phone,
        referredBy: referredByUid
      });
      console.log('Signup successful:', result);
      
      addNotification('Account created successfully! Welcome to DigiLinex!', 'success');

      // Ask referral if URL contains ref and field was empty (to confirm)
      if (refFromUrl && !formData.referralCode) {
        const userId = result.user?.uid;
        if (userId) setAuthedUserId(userId);
        setShowReferral(true);
      } else {
        navigate('/dashboard');
      }
      
    } catch (error) {
      console.error('Signup error details:', {
        code: error.code,
        message: error.message,
        fullError: error
      });
      
      // Use the enhanced error message from AuthContext
      const errorMessage = error.message || 'Failed to create account. Please try again.';
      addNotification(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSignup = async (provider) => {
    if (!formData.agreeToTerms) {
      addNotification('Please agree to the terms and conditions', 'error');
      return;
    }

    try {
      setIsLoading(true);
      
      if (provider === 'google') {
        // Use AuthContext signupWithGoogle function (now uses popup)
        const result = await signupWithGoogle();
        
        if (result) {
          addNotification('Account created successfully with Google!', 'success');
          if (refFromUrl) {
            const userId = result.user?.uid;
            if (userId) setAuthedUserId(userId);
            setShowReferral(true);
          } else {
            navigate('/dashboard');
          }
        }
      }
    } catch (error) {
      console.error('Social signup error:', error);
      
      // Use the enhanced error message from AuthContext
      const errorMessage = error.message || 'Failed to create account with Google. Please try again.';
      addNotification(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleWalletSignup = async () => {
    try {
      if (!isConnected || !address) {
        addNotification('Please connect your wallet first.', 'error');
        return;
      }
      const signature = await signMessageAsync({ message: 'Login to Digi Linex' });
      if (!signature) {
        addNotification('Signature was not obtained. Try again.', 'error');
        return;
      }

      // Find existing user by walletAddress
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('walletAddress', '==', address));
      const snap = await getDocs(q);

      let userDocId = '';
      if (!snap.empty) {
        userDocId = snap.docs[0].id;
        const userRef = doc(db, 'users', userDocId);
        await setDoc(userRef, { lastLoginAt: serverTimestamp() }, { merge: true });
      } else {
        const newUserRef = doc(collection(db, 'users'));
        userDocId = newUserRef.id;
        const generateReferralCode = () => `DLX${Math.floor(10000 + Math.random() * 90000)}`;
        await setDoc(newUserRef, {
          uid: userDocId,
          fullName: formData.name || '',
          email: formData.email || '',
          phone: formData.phone || '',
          referralCode: generateReferralCode(),
          level: 'beginner',
          walletBalance: 0,
          totalEarnings: 0,
          totalSpent: 0,
          referralCount: 0,
          status: 'active',
          isVerified: false,
          avatar: '',
          bio: '',
          location: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
          authMethod: 'wallet',
          walletAddress: address,
          walletSignature: signature,
        });
      }

      setAuthedUserId(userDocId);
      setShowReferral(true);
    } catch (e) {
      addNotification(e?.message || 'Wallet signup failed.', 'error');
    }
  };

  const handleReferralSubmit = async (code) => {
    try {
      if (!authedUserId) {
        setShowReferral(false);
        navigate('/dashboard');
        return;
      }
      if (code) {
        const userRef = doc(db, 'users', authedUserId);
        await setDoc(userRef, { referredBy: code }, { merge: true });
      }
      setShowReferral(false);
      navigate('/dashboard');
    } catch (e) {
      setShowReferral(false);
      navigate('/dashboard');
    }
  };

  const handlePhoneSignup = () => {
    setShowPhoneOtp(true);
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 40) return 'bg-red-500';
    if (passwordStrength < 60) return 'bg-orange-500';
    if (passwordStrength < 80) return 'bg-yellow-500';
    if (passwordStrength < 100) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength < 40) return 'Very Weak';
    if (passwordStrength < 60) return 'Weak';
    if (passwordStrength < 80) return 'Good';
    if (passwordStrength < 100) return 'Strong';
    return 'Very Strong';
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full"
    >
      {/* Social Login Buttons */}
      <div className="mb-6">
        <AnimatedButton
          onClick={() => handleSocialSignup('google')}
          variant="outline"
          className="w-full flex items-center justify-center space-x-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
          disabled={isLoading}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span>Continue with Google</span>
        </AnimatedButton>
      </div>

      {/* Wallet + Phone + Social Buttons */}
      <div className="mb-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1">
              <ConnectButton chainStatus="icon" showBalance={false} accountStatus={{ smallScreen: 'avatar', largeScreen: 'full' }} />
            </div>
            <AnimatedButton
              onClick={handleWalletSignup}
              variant="outline"
              className="flex-1 flex items-center justify-center space-x-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <span>Sign & Continue</span>
            </AnimatedButton>
          </div>
          <AnimatedButton
            onClick={handlePhoneSignup}
            variant="outline"
            className="w-full flex items-center justify-center space-x-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <span>Continue with Phone (OTP)</span>
          </AnimatedButton>
          <AnimatedButton
            onClick={() => handleSocialSignup('google')}
            variant="outline"
            className="w-full flex items-center justify-center space-x-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
            disabled={isLoading}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Continue with Google</span>
          </AnimatedButton>
        </div>
      </div>

      {/* Divider */}
      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/20" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-transparent text-gray-300">Or continue with email</span>
        </div>
      </div>

      {/* Signup Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              errors.name 
                ? 'border-red-500 focus:border-red-500' 
                : 'border-gray-600 bg-gray-700 text-white focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            placeholder="Enter your full name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              errors.email 
                ? 'border-red-500 focus:border-red-500' 
                : 'border-gray-600 bg-gray-700 text-white focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            placeholder="Enter your email address"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 rounded-lg border transition-colors ${
              errors.phone 
                ? 'border-red-500 focus:border-red-500' 
                : 'border-gray-600 bg-gray-700 text-white focus:border-blue-500'
            } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            placeholder="Enter your phone number (optional)"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Password *
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${
                errors.password 
                  ? 'border-red-500 focus:border-red-500' 
                  : 'border-gray-600 bg-gray-700 text-white focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
              placeholder="Create a strong password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
            >
              {showPassword ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
          
          {/* Password Strength Indicator */}
          {formData.password && (
            <div className="mt-2">
              <div className="flex items-center space-x-2">
                <div className="flex-1 rounded-full h-2 bg-gray-600">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                    style={{ width: `${passwordStrength}%` }}
                  />
                </div>
                <span className={`text-xs font-medium ${
                  passwordStrength < 40 ? 'text-red-500' : 
                  passwordStrength < 60 ? 'text-orange-500' :
                  passwordStrength < 80 ? 'text-yellow-500' : 
                  passwordStrength < 100 ? 'text-blue-500' : 'text-green-500'
                }`}>
                  {getPasswordStrengthText()}
                </span>
              </div>
            </div>
          )}
          
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Confirm Password *
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors ${
                errors.confirmPassword 
                  ? 'border-red-500 focus:border-red-500' 
                  : 'border-gray-600 bg-gray-700 text-white focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
              placeholder="Confirm your password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
            >
              {showConfirmPassword ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>
          )}
        </div>

        {/* Referral Code Field */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-300">
            Referral Code (Optional)
          </label>
          <input
            type="text"
            name="referralCode"
            value={formData.referralCode}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border transition-colors border-gray-600 bg-gray-700 text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            placeholder="Enter referral code if you have one"
          />
        </div>

        {/* Terms and Conditions */}
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleInputChange}
            className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label className="text-sm text-gray-300">
            I agree to the{' '}
            <Link to="/terms" className="text-blue-600 hover:text-blue-500 underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-blue-600 hover:text-blue-500 underline">
              Privacy Policy
            </Link>
          </label>
        </div>

        {/* Submit Button */}
        <AnimatedButton
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isLoading || Object.keys(errors).length > 0 || !formData.agreeToTerms}
        >
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </AnimatedButton>
      </form>

      {/* Login Link */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-400">
          Already have an account?{' '}
          <Link 
            to="/login" 
            className="text-blue-600 hover:text-blue-500 font-medium transition-colors"
          >
            Sign in here
          </Link>
        </p>
      </div>
    </motion.div>

    <ReferralModal
      isOpen={showReferral}
      defaultCode={refFromUrl}
      onSubmit={handleReferralSubmit}
      onClose={() => {
        setShowReferral(false);
        navigate('/dashboard');
      }}
    />

    <PhoneOtpModal
      isOpen={showPhoneOtp}
      initialPhone={formData.phone}
      onVerified={(user) => {
        setAuthedUserId(user?.uid || '');
        setShowPhoneOtp(false);
        setShowReferral(true);
      }}
      onClose={() => setShowPhoneOtp(false)}
    />
    </>
  );
};

export default SignupForm;