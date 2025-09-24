import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { auth } from '../firebase/config';
import { getUser } from '../firebase/firestore';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let unsubscribe;

    const initializeAuth = async () => {
      try {
        // Set Firebase Auth persistence
        await setPersistence(auth, browserLocalPersistence);
        
        // Listen for auth state changes
        unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
          try {
            setLoading(true);
            setError(null);

            if (firebaseUser) {
              setUser(firebaseUser);
              
              // Fetch user profile from Firestore
              try {
                const profile = await getUser(firebaseUser.uid);
                setUserProfile(profile);
              } catch (profileError) {
                console.warn('Could not fetch user profile:', profileError);
                // Set basic profile from Firebase Auth
                setUserProfile({
                  uid: firebaseUser.uid,
                  email: firebaseUser.email,
                  displayName: firebaseUser.displayName,
                  photoURL: firebaseUser.photoURL,
                  emailVerified: firebaseUser.emailVerified,
                  createdAt: firebaseUser.metadata.creationTime,
                  lastLoginAt: firebaseUser.metadata.lastSignInTime
                });
              }
            } else {
              setUser(null);
              setUserProfile(null);
            }
          } catch (error) {
            console.error('Auth state change error:', error);
            setError(error.message);
          } finally {
            setLoading(false);
          }
        });
      } catch (error) {
        console.error('Auth initialization error:', error);
        setError(error.message);
        setLoading(false);
      }
    };

    initializeAuth();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const updateUserProfile = async (updates) => {
    try {
      if (user) {
        const updatedProfile = { ...userProfile, ...updates };
        setUserProfile(updatedProfile);
        return updatedProfile;
      }
    } catch (error) {
      console.error('Error updating user profile:', error);
      setError(error.message);
      throw error;
    }
  };

  const refreshUserProfile = async () => {
    try {
      if (user) {
        const profile = await getUser(user.uid);
        setUserProfile(profile);
        return profile;
      }
    } catch (error) {
      console.error('Error refreshing user profile:', error);
      setError(error.message);
      throw error;
    }
  };

  const clearError = () => {
    setError(null);
  };

  const value = {
    user,
    userProfile,
    loading,
    error,
    updateUserProfile,
    refreshUserProfile,
    clearError,
    isAuthenticated: !!user,
    isEmailVerified: user?.emailVerified || false,
    userId: user?.uid || null,
    userEmail: user?.email || null,
    userName: userProfile?.displayName || user?.displayName || null,
    userPhoto: userProfile?.photoURL || user?.photoURL || null
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;