import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { doc, getDoc, updateDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import Card from '../components/Common/Card';
import Button from '../components/Common/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { useAccount, useSignMessage, useDisconnect } from 'wagmi';
import walletConnectLogo from '../assets/walletConnect.png';

const Profile = () => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [walletConnecting, setWalletConnecting] = useState(false);
  
  // Wallet connection hooks
  const { address, isConnected } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const { openConnectModal } = useConnectModal();
  const { disconnect } = useDisconnect();
  
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    uid: '',
    referralCode: '',
    joinDate: '',
    lastLogin: '',
    walletAddress: '',
    authMethod: ''
  });
  const [editForm, setEditForm] = useState({
    name: '',
    phone: ''
  });

  useEffect(() => {
    const loadProfileData = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      try {
        // Get user data from Firestore
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        
        const userData = userDoc.exists() ? userDoc.data() : {};
        
        const profile = {
          name: userData.name || currentUser.displayName || 'Not provided',
          email: currentUser.email || 'Not provided',
          phone: userData.phone || 'Not provided',
          uid: currentUser.uid,
          referralCode: userData.referralCode || 'Not provided',
          walletAddress: userData.walletAddress || 'Not connected',
          authMethod: userData.authMethod || 'email',
          joinDate: userData.createdAt ? 
            new Date(userData.createdAt.seconds * 1000).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }) : 
            new Date(currentUser.metadata.creationTime).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }),
          lastLogin: userData.lastLoginAt ? 
            new Date(userData.lastLoginAt.seconds * 1000).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            }) : 
            new Date(currentUser.metadata.lastSignInTime).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })
        };

        setProfileData(profile);
        setEditForm({
          name: profile.name,
          phone: profile.phone === 'Not provided' ? '' : profile.phone
        });
      } catch (error) {
        console.error('Error loading profile:', error);
        addNotification('Failed to load profile data', 'error');
      } finally {
        setLoading(false);
      }
    };

    loadProfileData();
  }, [currentUser, addNotification]);

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveProfile = async () => {
    if (!currentUser) return;

    setUpdating(true);
    try {
      // Update user document in Firestore
      await updateDoc(doc(db, 'users', currentUser.uid), {
        name: editForm.name.trim(),
        phone: editForm.phone.trim(),
        updatedAt: new Date()
      });

      // Update local state
      setProfileData(prev => ({
        ...prev,
        name: editForm.name.trim() || 'Not provided',
        phone: editForm.phone.trim() || 'Not provided'
      }));

      setIsEditing(false);
      addNotification('Profile updated successfully', 'success');
    } catch (error) {
      console.error('Error updating profile:', error);
      addNotification('Failed to update profile', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const handleCancelEdit = () => {
    setEditForm({
      name: profileData.name === 'Not provided' ? '' : profileData.name,
      phone: profileData.phone === 'Not provided' ? '' : profileData.phone
    });
    setIsEditing(false);
  };

  const handleWalletConnect = async () => {
    try {
      setWalletConnecting(true);
      
      if (!isConnected || !address) {
        if (openConnectModal) {
          openConnectModal();
          return;
        }
        addNotification('Wallet modal unavailable. Please ensure Web3Provider is set up.', 'error');
        return;
      }
      
      const signature = await signMessageAsync({ message: 'Connect wallet to DigiLinex profile' });
      if (!signature) {
        addNotification('Signature was not obtained. Please try again.', 'error');
        return;
      }

      // Update user document with wallet address
      await setDoc(doc(db, 'users', currentUser.uid), {
        walletAddress: address,
        walletSignature: signature,
        updatedAt: serverTimestamp()
      }, { merge: true });

      // Update local state
      setProfileData(prev => ({
        ...prev,
        walletAddress: address
      }));

      addNotification('Wallet connected successfully!', 'success');
    } catch (error) {
      console.error('Wallet connection error:', error);
      addNotification(error?.message || 'Failed to connect wallet. Please try again.', 'error');
    } finally {
      setWalletConnecting(false);
    }
  };

  const handleWalletDisconnect = async () => {
    try {
      if (disconnect) disconnect();
      if (currentUser?.uid) {
        await setDoc(doc(db, 'users', currentUser.uid), {
          walletAddress: '',
          walletSignature: '',
          updatedAt: serverTimestamp()
        }, { merge: true });
      }
      setProfileData(prev => ({ ...prev, walletAddress: 'Not connected' }));
      addNotification('Wallet disconnected.', 'success');
    } catch (e) {
      console.error('Wallet disconnect error:', e);
      addNotification(e?.message || 'Failed to disconnect wallet.', 'error');
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
          <LoadingSpinner size="large" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4 shadow-lg">
            {profileData.name.charAt(0).toUpperCase() || '?'}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            My Profile
          </h1>
          <p className="text-gray-400">
            Manage your account information and settings
          </p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="overflow-hidden">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">
                  Profile Information
                </h2>
                {!isEditing ? (
                  <Button
                    onClick={() => setIsEditing(true)}
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30 hover:border-white/50 transition-all duration-200"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Profile
                  </Button>
                ) : (
                  <div className="flex space-x-2">
                    <Button
                      onClick={handleSaveProfile}
                      disabled={updating}
                      className="bg-green-600 hover:bg-green-700 text-white border-green-600 hover:border-green-700"
                    >
                      {updating ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Saving...
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Save
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={handleCancelEdit}
                      disabled={updating}
                      className="bg-gray-600 hover:bg-gray-700 text-white border-gray-600 hover:border-gray-700"
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-800 text-white transition-colors"
                      placeholder="Enter your full name"
                    />
                  ) : (
                    <div className="flex items-center space-x-2">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="text-white font-medium">
                        {profileData.name}
                      </span>
                    </div>
                  )}
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Email Address
                  </label>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-white font-medium">
                      {profileData.email}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-900 text-green-200">
                      Verified
                    </span>
                  </div>
                </div>

                {/* Phone Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editForm.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-800 text-white transition-colors"
                      placeholder="Enter your phone number"
                    />
                  ) : (
                    <div className="flex items-center space-x-2">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-white font-medium">
                        {profileData.phone}
                      </span>
                    </div>
                  )}
                </div>

                {/* User ID / Referral Code Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    User ID / Referral Code
                  </label>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    <span className="text-white font-mono text-sm bg-gray-800 px-2 py-1 rounded">
                      {profileData.referralCode}
                    </span>
                  </div>
                </div>

                {/* Join Date Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Member Since
                  </label>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-white font-medium">
                      {profileData.joinDate}
                    </span>
                  </div>
                </div>

                {/* Last Login Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Last Login
                  </label>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-white font-medium">
                      {profileData.lastLogin}
                    </span>
                  </div>
                </div>

                {/* Wallet Address Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Wallet Address
                  </label>
                  <div className="flex items-center space-x-2">
                    <img src={walletConnectLogo} alt="Wallet" className="w-5 h-5" />
                    {profileData.walletAddress === 'Not connected' ? (
                      <span className="text-gray-400 italic">Not connected</span>
                    ) : (
                      <span className="text-white font-mono text-sm bg-gray-800 px-2 py-1 rounded">
                        {profileData.walletAddress.slice(0, 6)}...{profileData.walletAddress.slice(-4)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Authentication Method Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Login Method
                  </label>
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span className="text-white font-medium capitalize">
                      {profileData.authMethod}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Account Security Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Account Security
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-4 bg-green-900/20 rounded-lg border border-green-800">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-900 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-white">Email Verified</p>
                      <p className="text-sm text-gray-400">Your email is verified</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-blue-900/20 rounded-lg border border-blue-800">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-900 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-white">Account Secured</p>
                      <p className="text-sm text-gray-400">Protected by Firebase Auth</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Wallet Connection Section */}
              <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={walletConnectLogo} alt="WalletConnect" className="w-8 h-8" />
                    <div>
                      <p className="font-medium text-white">Wallet Connection</p>
                      <p className="text-sm text-gray-400">
                        {profileData.walletAddress === 'Not connected' 
                          ? 'Connect your wallet for Web3 features' 
                          : `Connected: ${profileData.walletAddress.slice(0, 6)}...${profileData.walletAddress.slice(-4)}`
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={handleWalletConnect}
                      disabled={walletConnecting}
                      className={`${
                        profileData.walletAddress === 'Not connected'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0'
                          : 'bg-green-600 hover:bg-green-700 text-white border-green-600 hover:border-green-700'
                      } transition-all duration-200`}
                    >
                      {walletConnecting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Connecting...
                        </>
                      ) : profileData.walletAddress === 'Not connected' ? (
                        'Connect Wallet'
                      ) : (
                        'Reconnect'
                      )}
                    </Button>
                    {profileData.walletAddress !== 'Not connected' && (
                      <Button
                        onClick={handleWalletDisconnect}
                        className="bg-gray-600 hover:bg-gray-700 text-white border-gray-600 hover:border-gray-700"
                      >
                        Disconnect
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;