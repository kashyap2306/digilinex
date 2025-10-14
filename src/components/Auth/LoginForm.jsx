import React, { useState, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { sendPasswordResetEmail, signInWithPopup, signInWithRedirect, signInAnonymously } from 'firebase/auth';
import { auth, twitterProvider } from '../../firebase/config';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import AnimatedButton from '../AnimatedButton';
import LoadingSpinner from '../LoadingSpinner';
import ReferralModal from '../Popups/ReferralModal';
import { db } from '../../firebase/config';
import { collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, where } from 'firebase/firestore';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { useAccount, useSignMessage } from 'wagmi';
import walletConnectLogo from '../../assets/walletConnect.png';
import twitterLogo from '../../assets/twitter.png';
import phoneLogo from '../../assets/phone.svg';
import SuccessCheck from '../Common/SuccessCheck';

const LoginForm = () => {
  const { login, loginWithGoogle, currentUser } = useAuth();
  const { addNotification } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const { address, isConnected } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const { openConnectModal } = useConnectModal();

  const refFromUrl = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return (params.get('ref') || '').toUpperCase();
  }, [location.search]);

  const [showReferral, setShowReferral] = useState(false);
  const [authedUserId, setAuthedUserId] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  // Phone login handled via dedicated page

  // Real-time validation
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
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
      case 'password':
        if (!value) {
          newErrors.password = 'Password is required';
        } else if (value.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        } else {
          delete newErrors.password;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: fieldValue
    }));

    // Real-time validation for text inputs
    if (type !== 'checkbox') {
      validateField(name, fieldValue);
    }
  };

  const validateForm = () => {
    const emailValid = validateField('email', formData.email);
    const passwordValid = validateField('password', formData.password);
    return emailValid && passwordValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      addNotification({ type: 'error', title: 'Validation', message: 'Please fix the errors in the form' });
      return;
    }

    try {
      setIsLoading(true);
      
      // Log email and password for debugging
      console.log('Login attempt:', { email: formData.email, password: formData.password });
      
      // Use AuthContext login function
      const result = await login(formData.email, formData.password);
      console.log('Login successful:', result);
      
      addNotification({ type: 'success', title: 'Login', message: 'Welcome back! Login successful.' });
      // Show success animation then redirect
      setShowSuccess(true);
      
    } catch (error) {
      console.error('Login error details:', {
        code: error.code,
        message: error.message,
        fullError: error
      });
      
      // Use the enhanced error message from AuthContext
      const errorMessage = error.message || 'Failed to login. Please try again.';
      addNotification({ type: 'error', title: 'Login', message: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      setIsLoading(true);
      
      if (provider === 'google') {
        // Use AuthContext loginWithGoogle function (now uses popup)
        const result = await loginWithGoogle();
        
        if (result) {
          addNotification({ type: 'success', title: 'Google Login', message: 'Logged in successfully with Google!' });
          // Ask referral after Google login if URL contains ref
          if (refFromUrl) {
            const userId = result.user?.uid;
            if (userId) setAuthedUserId(userId);
            setShowReferral(true);
          } else {
            setShowSuccess(true);
          }
        }
      } else if (provider === 'twitter') {
        // Persist referral code across redirect
        if (refFromUrl) {
          sessionStorage.setItem('pendingRef', refFromUrl);
        }
        
        // Use popup for better UX instead of redirect
        const result = await signInWithPopup(auth, twitterProvider);
        // Ensure Firestore user document exists and update last login
        if (result?.user?.uid) {
          const userRef = doc(db, 'users', result.user.uid);
          const userSnap = await getDoc(userRef);
          if (!userSnap.exists()) {
            const generateReferralCode = () => `DLX${Math.floor(1000 + Math.random() * 9000)}`;
            await setDoc(userRef, {
              uid: result.user.uid,
              fullName: result.user.displayName || '',
              email: result.user.email || '',
              phone: result.user.phoneNumber || '',
              referralCode: generateReferralCode(),
              level: 'beginner',
              walletBalance: 0,
              totalEarnings: 0,
              totalSpent: 0,
              referralCount: 0,
              status: 'active',
              isVerified: false,
              avatar: result.user.photoURL || '',
              bio: '',
              location: '',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
              lastLoginAt: serverTimestamp(),
              authMethod: 'twitter',
            });
          } else {
            await setDoc(userRef, { lastLoginAt: serverTimestamp() }, { merge: true });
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
        }
        
        if (result) {
          addNotification({ type: 'success', title: 'Twitter Login', message: 'Logged in successfully with Twitter!' });
          // Ask referral after Twitter login if URL contains ref
          if (refFromUrl) {
            const userId = result.user?.uid;
            if (userId) setAuthedUserId(userId);
            setShowReferral(true);
          } else {
            setShowSuccess(true);
          }
        }
      }
    } catch (error) {
      console.error('Social login error:', error);
      
      // Enhanced error handling
      let errorMessage = 'Failed to login. Please try again.';
      
      if (error.code === 'auth/popup-closed-by-user') {
        errorMessage = 'Login was cancelled. Please try again.';
      } else if (error.code === 'auth/popup-blocked') {
        errorMessage = 'Pop-up was blocked. Please allow pop-ups and try again.';
      } else if (error.code === 'auth/account-exists-with-different-credential') {
        errorMessage = 'An account already exists with this email using a different sign-in method.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      addNotification({ type: 'error', title: 'Social Login', message: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const handleWalletLogin = async () => {
    try {
      setIsLoading(true);
      
      if (!isConnected || !address) {
        if (openConnectModal) {
          openConnectModal();
          return;
        }
        addNotification({ type: 'error', title: 'Wallet', message: 'Wallet modal unavailable. Ensure Web3Provider is set up.' });
        return;
      }
      
      const signature = await signMessageAsync({ message: 'Login to DigiLinex' });
      if (!signature) {
        addNotification({ type: 'error', title: 'Wallet', message: 'Signature was not obtained. Try again.' });
        return;
      }
      // If already logged in (email/social), attach wallet to existing user
      let userDocId = currentUser?.uid || '';
      if (!userDocId) {
        // Sign in anonymously to get a Firebase session for protected routes
        try {
          const anon = await signInAnonymously(auth);
          userDocId = anon.user?.uid || '';
        } catch (e) {
          console.error('Anonymous sign-in failed:', e);
          addNotification({ type: 'error', title: 'Wallet', message: e?.message || 'Anonymous sign-in not allowed. Enable it in Firebase Auth settings.' });
          return;
        }
      }

      const userRef = doc(db, 'users', userDocId);
      const userSnap = await getDoc(userRef);
      if (!userSnap.exists()) {
        const generateReferralCode = () => `DLX${Math.floor(10000 + Math.random() * 90000)}`;
        await setDoc(userRef, {
          uid: userDocId,
          fullName: '',
          email: '',
          phone: '',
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
      } else {
        await setDoc(userRef, { 
          lastLoginAt: serverTimestamp(),
          walletAddress: address,
          walletSignature: signature 
        }, { merge: true });
      }

      addNotification({ type: 'success', title: 'Wallet', message: 'Wallet connected successfully!' });
      
      // Handle referral if present
      if (refFromUrl) {
        setAuthedUserId(userDocId);
        setShowReferral(true);
      } else {
        setShowSuccess(true);
      }
    } catch (e) {
      console.error('Wallet login error:', e);
      addNotification({ type: 'error', title: 'Wallet', message: e?.message || 'Wallet login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReferralSubmit = async (code) => {
    try {
      if (!authedUserId) {
        setShowReferral(false);
        setShowSuccess(true);
        return;
      }
      if (code) {
        const normalized = (code || '').toUpperCase().trim();
        const usersCol = collection(db, 'users');
        const q = query(usersCol, where('referralCode', '==', normalized));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const referrerUid = snap.docs[0].id;
          const userRef = doc(db, 'users', authedUserId);
          await setDoc(userRef, { referredBy: referrerUid }, { merge: true });
        }
      }
      setShowReferral(false);
      setShowSuccess(true);
    } catch (e) {
      setShowReferral(false);
      setShowSuccess(true);
    }
  };

  const handleForgotPassword = async () => {
    if (!formData.email) {
      addNotification({ type: 'error', title: 'Forgot Password', message: 'Please enter your email address first' });
      return;
    }

    try {
      setIsLoading(true);
      await sendPasswordResetEmail(auth, formData.email);
      addNotification({ type: 'success', title: 'Forgot Password', message: 'Password reset email sent! Check your inbox.' });
    } catch (error) {
      console.error('Password reset error:', error);
      let errorMessage = 'Failed to send password reset email';
      
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email address';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address';
          break;
        default:
          errorMessage = error.message || 'Failed to send password reset email';
      }
      
      addNotification({ type: 'error', title: 'Forgot Password', message: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <>
      {showSuccess && (
        <SuccessCheck duration={1500} onComplete={() => navigate('/dashboard')} />
      )}
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-gray-200">Sign in to your DigiLinex account</p>
        </div>

        {/* Social Login Options - Icon Only */}
        <div className="mb-8">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Google Login */}
            <button
              type="button"
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
              className="group flex items-center justify-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              title="Login with Google"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </button>

            {/* Twitter Login */}
            <button
              type="button"
              onClick={() => handleSocialLogin('twitter')}
              disabled={isLoading}
              className="group flex items-center justify-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              title="Login with Twitter/X"
            >
              <img src={twitterLogo} alt="Twitter/X" className="w-8 h-8" />
            </button>

            {/* Phone Login */}
            <button
              type="button"
              onClick={() => navigate('/login/phone')}
              disabled={isLoading}
              className="group flex items-center justify-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              title="Login with Phone"
            >
              <img src={phoneLogo} alt="Phone" className="w-8 h-8" />
            </button>

            {/* Wallet Connect */}
            <button
              type="button"
              onClick={handleWalletLogin}
              disabled={isLoading}
              className="group flex items-center justify-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              title="Connect Wallet"
            >
              <img src={walletConnectLogo} alt="WalletConnect" className="w-8 h-8" />
            </button>
          </div>
          
          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gray-800/70 text-gray-300">Or continue with email</span>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-200">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 bg-white/90 backdrop-blur-sm border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white ${
                errors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-500/20' : ''
              }`}
              placeholder="Enter your email address"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-400">{errors.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-200">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 pr-12 rounded-xl border transition-all duration-300 bg-white/90 backdrop-blur-sm border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white ${
                  errors.password ? 'border-red-400 focus:border-red-400 focus:ring-red-500/20' : ''
                }`}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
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
            {errors.password && (
              <p className="mt-1 text-sm text-red-400">{errors.password}</p>
            )}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleInputChange}
                className="w-4 h-4 text-blue-600 bg-white/90 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
              <span className="ml-2 text-sm text-gray-200">Remember me</span>
            </label>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              Forgot password?
            </button>
          </div>

          {/* Submit Button */}
          <AnimatedButton
            type="submit"
            variant="primary"
            size="lg"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            disabled={isLoading || Object.keys(errors).length > 0}
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <LoadingSpinner size="sm" />
                <span>Signing In...</span>
              </div>
            ) : (
              'Sign In'
            )}
          </AnimatedButton>
        </form>

        {/* Signup Link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-200">
            New here?{' '}
            <Link 
              to="/signup" 
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>

      <ReferralModal
        isOpen={showReferral}
        defaultCode={refFromUrl}
        onSubmit={handleReferralSubmit}
        onClose={() => {
          setShowReferral(false);
          navigate('/dashboard');
        }}
      />
    </>
  );
};

export default LoginForm;