import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp, collection, query, where, getDocs } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase/config';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};



export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Handle OAuth redirect results (e.g., Twitter/X)
  useEffect(() => {
    (async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result && result.user) {
          // Ensure user document exists
          await createUserDocument(result.user, { provider: 'oauth' });

          // Attach referral if stored prior to redirect
          const pendingRef = sessionStorage.getItem('pendingRef');
          if (pendingRef) {
            try {
              const usersRef = collection(db, 'users');
              const q = query(usersRef, where('referralCode', '==', pendingRef.toUpperCase()));
              const snap = await getDocs(q);
              if (!snap.empty) {
                const referrerUid = snap.docs[0].id;
                const userRef = doc(db, 'users', result.user.uid);
                await setDoc(userRef, { referredBy: referrerUid }, { merge: true });
              }
            } finally {
              sessionStorage.removeItem('pendingRef');
            }
          }
        }
      } catch (e) {
        // If no redirect result or storage inaccessible, just continue
        if (process.env.NODE_ENV === 'development') {
          console.debug('No OAuth redirect result to process:', e?.message || e);
        }
      }
    })();
  }, []);

  // Create user document in Firestore
  const createUserDocument = async (user, additionalData = {}) => {
    if (!user) return;
    
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      const { displayName, email, photoURL } = user;
      
      // Generate unique referral code per requirement: DLX{USER_ID} (numeric suffix)
      const generateReferralCode = () => {
        const num = Math.floor(1000 + Math.random() * 9000); // 4 digits
        return `DLX${num}`;
      };

      // Ensure uniqueness by checking Firestore
      let referralCode = generateReferralCode();
      try {
        let attempts = 0;
        while (attempts < 5) {
          const usersRef = collection(db, 'users');
          const q = query(usersRef, where('referralCode', '==', referralCode));
          const snap = await getDocs(q);
          if (snap.empty) break; // unique
          referralCode = generateReferralCode();
          attempts += 1;
        }
      } catch (e) {
        console.warn('Referral code uniqueness check failed, proceeding with generated code.', e);
      }
      
      try {
        await setDoc(userRef, {
          uid: user.uid,
          fullName: displayName || additionalData.fullName || '',
          email,
          phone: additionalData.phone || '',
          referralCode,
          referredBy: additionalData.referredBy || '',
          level: 'beginner',
          walletBalance: 0,
          totalEarnings: 0,
          totalSpent: 0,
          referralCount: 0,
          status: 'active',
          isVerified: false,
          avatar: photoURL || '',
          bio: '',
          location: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
          ...additionalData
        });
      } catch (error) {
        console.error('Error creating user document:', error);
        throw error;
      }
    }
  };

  // Signup function
  const signup = async (email, password, additionalData = {}) => {
    try {
      setError(null);
      setLoading(true);
      
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update profile if displayName provided
      if (additionalData.fullName || additionalData.name) {
        await updateProfile(result.user, {
          displayName: additionalData.fullName || additionalData.name
        });
      }
      
      // Create user document in Firestore
      await createUserDocument(result.user, additionalData);
      
      return result;
    } catch (error) {
      console.error('Signup error:', error);
      
      // Enhanced error handling for better user experience
      let enhancedError = { ...error };
      
      switch (error.code) {
        case 'auth/email-already-in-use':
          enhancedError.message = 'An account with this email already exists. Please try logging in instead.';
          enhancedError.suggestion = 'login';
          break;
        case 'auth/weak-password':
          enhancedError.message = 'Password is too weak. Please use at least 6 characters with a mix of letters and numbers.';
          break;
        case 'auth/invalid-email':
          enhancedError.message = 'Please enter a valid email address.';
          break;
        case 'auth/operation-not-allowed':
          enhancedError.message = 'Email/password accounts are not enabled. Please contact support.';
          break;
        default:
          enhancedError.message = error.message || 'Failed to create account. Please try again.';
      }
      
      setError(enhancedError.message);
      throw enhancedError;
    } finally {
      setLoading(false);
    }
  };

  // Login function
  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);
      
      const result = await signInWithEmailAndPassword(auth, email, password);
      
      // Update last login time
      const userRef = doc(db, 'users', result.user.uid);
      await setDoc(userRef, {
        lastLoginAt: serverTimestamp()
      }, { merge: true });
      
      return result;
    } catch (error) {
      console.error('Login error:', error);
      
      // Enhanced error handling for login
      let enhancedError = { ...error };
      
      switch (error.code) {
        case 'auth/user-not-found':
          enhancedError.message = 'No account found with this email address.';
          break;
        case 'auth/wrong-password':
          enhancedError.message = 'Incorrect password. Please try again.';
          break;
        case 'auth/invalid-email':
          enhancedError.message = 'Please enter a valid email address.';
          break;
        case 'auth/user-disabled':
          enhancedError.message = 'This account has been disabled. Please contact support.';
          break;
        case 'auth/too-many-requests':
          enhancedError.message = 'Too many failed login attempts. Please try again later.';
          break;
        case 'auth/invalid-credential':
          enhancedError.message = 'Invalid email or password. Please check your credentials and try again.';
          break;
        case 'auth/network-request-failed':
          enhancedError.message = 'Network error. Please check your internet connection.';
          break;
        default:
          enhancedError.message = error.message || 'Failed to sign in. Please try again.';
      }
      
      setError(enhancedError.message);
      throw enhancedError;
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Google signup function
  const signupWithGoogle = async (additionalData = {}) => {
    try {
      setError(null);
      setLoading(true);
      
      // Clear any existing popup windows to avoid CORS issues
      if (window.googleAuthPopup && !window.googleAuthPopup.closed) {
        window.googleAuthPopup.close();
      }
      
      // Use popup for better user experience and reliability
      const result = await signInWithPopup(auth, googleProvider);
      
      // Create user document if this is a new user
      await createUserDocument(result.user, {
        ...additionalData,
        provider: 'google'
      });
      
      return result;
    } catch (error) {
      console.error('Google signup error:', error);
      
      // Enhanced error handling for Google signup
      let enhancedError = { ...error };
      
      switch (error.code) {
        case 'auth/popup-closed-by-user':
          enhancedError.message = 'Sign-up was cancelled. Please try again.';
          break;
        case 'auth/popup-blocked':
          enhancedError.message = 'Pop-up was blocked by your browser. Please allow pop-ups and try again.';
          break;
        case 'auth/network-request-failed':
          enhancedError.message = 'Network error. Please check your internet connection and try again.';
          break;
        case 'auth/account-exists-with-different-credential':
          enhancedError.message = 'An account already exists with this email using a different sign-in method.';
          break;
        default:
          enhancedError.message = error.message || 'Failed to create account with Google. Please try again.';
      }
      
      setError(enhancedError.message);
      throw enhancedError;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    try {
      setError(null);
      setLoading(true);
      
      // Clear any existing popup windows to avoid CORS issues
      if (window.googleAuthPopup && !window.googleAuthPopup.closed) {
        window.googleAuthPopup.close();
      }
      
      // Use popup for better user experience and reliability
      const result = await signInWithPopup(auth, googleProvider);
      
      // Update last login time
      const userRef = doc(db, 'users', result.user.uid);
      await setDoc(userRef, {
        lastLoginAt: serverTimestamp()
      }, { merge: true });
      
      return result;
    } catch (error) {
      console.error('Google login error:', error);
      
      // Enhanced error handling for Google login
      let enhancedError = { ...error };
      
      switch (error.code) {
        case 'auth/popup-closed-by-user':
          enhancedError.message = 'Sign-in was cancelled. Please try again.';
          break;
        case 'auth/popup-blocked':
          enhancedError.message = 'Pop-up was blocked by your browser. Please allow pop-ups and try again.';
          break;
        case 'auth/network-request-failed':
          enhancedError.message = 'Network error. Please check your internet connection and try again.';
          break;
        case 'auth/account-exists-with-different-credential':
          enhancedError.message = 'An account already exists with this email using a different sign-in method.';
          break;
        default:
          enhancedError.message = error.message || 'Failed to sign in with Google. Please try again.';
      }
      
      setError(enhancedError.message);
      throw enhancedError;
    } finally {
      setLoading(false);
    }
  };

  // Reset password function
  const resetPassword = async (email) => {
    try {
      setError(null);
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Update user profile
  const updateUserProfile = async (updates) => {
    try {
      setError(null);
      
      if (currentUser) {
        await updateProfile(currentUser, updates);
        
        // Update Firestore document
        const userRef = doc(db, 'users', currentUser.uid);
        await setDoc(userRef, {
          ...updates,
          updatedAt: serverTimestamp()
        }, { merge: true });
        
        setCurrentUser(prev => ({ ...prev, ...updates }));
      }
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Check if user is admin
  const isAdmin = () => {
    return currentUser?.role === 'admin';
  };

  // Check if user is affiliate
  const isAffiliate = () => {
    return currentUser?.profile?.isAffiliate || false;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Get user data from Firestore
        try {
          const userRef = doc(db, 'users', user.uid);
          const userSnap = await getDoc(userRef);
          
          if (!userSnap.exists()) {
            // Create user document for users who don't have one
            await createUserDocument(user, {
              name: user.displayName,
              email: user.email,
              photoURL: user.photoURL
            });
          } else {
            // Update last login time for existing users
            await setDoc(userRef, {
              lastLoginAt: serverTimestamp()
            }, { merge: true });
          }
        } catch (error) {
          console.error('Error handling user state change:', error);
        }
      }
      
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    loading,
    error,
    signup,
    signupWithGoogle,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
    updateUserProfile,
    isAdmin,
    isAffiliate,
    setError
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;