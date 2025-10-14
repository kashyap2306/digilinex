import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { useTheme } from '../contexts/ThemeContext';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import Card, { CardHeader, CardTitle, CardSubtitle } from '../components/Common/Card';
import Button, { ButtonGroup, PrimaryButton, SecondaryButton, DangerButton } from '../components/Common/Button';
import {
  doc,
  getDoc,
  updateDoc,
  setDoc,
  deleteDoc
} from 'firebase/firestore';
import { db, auth, storage } from '../firebase/config';
import { sendEmailVerification, updatePassword, sendPasswordResetEmail, deleteUser } from 'firebase/auth';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import {
  Cog6ToothIcon,
  UserCircleIcon,
  ShieldCheckIcon,
  PaintBrushIcon,
  LinkIcon,
  KeyIcon,
  TrashIcon,
  ArrowDownTrayIcon,
  BugAntIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline';

const Settings = () => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const themeCtx = useTheme();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState('account');

  // User data
  const [userData, setUserData] = useState({});
  const [editProfile, setEditProfile] = useState({
    displayName: '',
    username: '',
    bio: '',
    photoURL: '',
    social: {
      twitter: '',
      telegram: '',
      linkedin: '',
      github: ''
    },
    walletAddress: ''
  });

  // Preferences
  const [preferences, setPreferences] = useState({
    language: 'en',
    notifications: { email: true, sms: false, push: true },
    privacy: { profileVisible: true, showEmail: false, showPhone: false },
    twoFactorEnabled: false
  });

  // Local OTP simulation for phone/email actions
  const [phone, setPhone] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [generatedPhoneOtp, setGeneratedPhoneOtp] = useState('');
  const [enteredPhoneOtp, setEnteredPhoneOtp] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);

  const sections = useMemo(() => ([
    { id: 'account', label: 'Account Settings', icon: ShieldCheckIcon },
    { id: 'preferences', label: 'Preferences', icon: Cog6ToothIcon },
    { id: 'profile', label: 'Profile Customization', icon: UserCircleIcon },
    { id: 'security', label: 'Security & Connections', icon: KeyIcon },
    { id: 'other', label: 'Other Features', icon: DocumentDuplicateIcon }
  ]), []);

  useEffect(() => {
    const load = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }
      try {
        const userRef = doc(db, 'users', currentUser.uid);
        const snap = await getDoc(userRef);
        const data = snap.exists() ? snap.data() : {};

        setUserData(data);
        setEmailVerified(!!currentUser.emailVerified);
        setPhone(data.phone || '');
        setPhoneVerified(!!data.phoneVerified);

        setPreferences({
          language: data.language || localStorage.getItem('language') || 'en',
          notifications: data.preferences?.notifications || { email: true, sms: false, push: true },
          privacy: data.preferences?.privacy || { profileVisible: true, showEmail: false, showPhone: false },
          twoFactorEnabled: !!data.twoFactorEnabled
        });

        setEditProfile({
          displayName: data.name || currentUser.displayName || '',
          username: data.username || '',
          bio: data.bio || '',
          photoURL: data.photoURL || currentUser.photoURL || '',
          social: {
            twitter: data.social?.twitter || '',
            telegram: data.social?.telegram || '',
            linkedin: data.social?.linkedin || '',
            github: data.social?.github || ''
          },
          walletAddress: data.walletAddress || ''
        });
      } catch (e) {
        console.error('Failed to load settings:', e);
        addNotification({ type: 'error', title: 'Error', message: 'Failed to load settings' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentUser, addNotification]);

  const savePreferences = async (nextPrefs) => {
    if (!currentUser) return;
    setSaving(true);
    try {
      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, {
        language: nextPrefs.language,
        preferences: {
          notifications: nextPrefs.notifications,
          privacy: nextPrefs.privacy
        },
        twoFactorEnabled: nextPrefs.twoFactorEnabled,
        updatedAt: new Date()
      });
      localStorage.setItem('language', nextPrefs.language);
      setPreferences(nextPrefs);
      addNotification({ type: 'success', title: 'Saved', message: 'Preferences updated' });
    } catch (e) {
      console.error(e);
      addNotification({ type: 'error', title: 'Error', message: 'Failed to save preferences' });
    } finally {
      setSaving(false);
    }
  };

  const handleThemeToggle = () => {
    try {
      // keep both contexts in sync
      themeCtx.toggleTheme();
    } catch (_) {}
    addNotification({ type: 'info', title: 'Theme', message: 'Theme preference saved' });
  };

  const sendEmailVerify = async () => {
    try {
      await sendEmailVerification(auth.currentUser);
      addNotification({ type: 'success', title: 'Email Verification', message: 'Verification email sent' });
    } catch (e) {
      console.error(e);
      addNotification({ type: 'error', title: 'Email Verification', message: 'Failed to send verification email' });
    }
  };

  const changePassword = async (oldPwd, newPwd) => {
    try {
      await updatePassword(auth.currentUser, newPwd);
      addNotification({ type: 'success', title: 'Password', message: 'Password changed successfully' });
    } catch (e) {
      console.error(e);
      addNotification({ type: 'error', title: 'Password', message: e?.message || 'Failed to change password' });
    }
  };

  const forgotPassword = async () => {
    try {
      await sendPasswordResetEmail(auth, currentUser.email);
      addNotification({ type: 'success', title: 'Reset Email', message: 'Password reset email sent' });
    } catch (e) {
      console.error(e);
      addNotification({ type: 'error', title: 'Reset Email', message: 'Failed to send reset email' });
    }
  };

  const toggle2FA = async () => {
    await savePreferences({ ...preferences, twoFactorEnabled: !preferences.twoFactorEnabled });
  };

  const generatePhoneOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedPhoneOtp(otp);
    addNotification({ type: 'info', title: 'OTP Sent', message: `Mock OTP: ${otp}` });
  };

  const verifyPhoneOtp = async () => {
    if (enteredPhoneOtp === generatedPhoneOtp && phone) {
      try {
        await updateDoc(doc(db, 'users', currentUser.uid), { phone, phoneVerified: true, updatedAt: new Date() });
        setPhoneVerified(true);
        addNotification({ type: 'success', title: 'Phone Verified', message: 'Phone number verified' });
      } catch (e) {
        addNotification({ type: 'error', title: 'Phone Verify', message: 'Failed to update phone verification' });
      }
    } else {
      addNotification({ type: 'error', title: 'Phone Verify', message: 'Invalid OTP' });
    }
  };

  const saveProfile = async () => {
    if (!currentUser) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'users', currentUser.uid), {
        name: editProfile.displayName,
        username: editProfile.username,
        bio: editProfile.bio,
        social: editProfile.social,
        walletAddress: editProfile.walletAddress,
        photoURL: editProfile.photoURL,
        updatedAt: new Date()
      });
      addNotification({ type: 'success', title: 'Profile', message: 'Profile updated' });
    } catch (e) {
      console.error(e);
      addNotification({ type: 'error', title: 'Profile', message: 'Failed to update profile' });
    } finally {
      setSaving(false);
    }
  };

  const uploadAvatar = async (file) => {
    if (!file || !currentUser) return;
    try {
      const ref = storageRef(storage, `profilePhotos/${currentUser.uid}`);
      await uploadBytes(ref, file);
      const url = await getDownloadURL(ref);
      setEditProfile(prev => ({ ...prev, photoURL: url }));
      addNotification({ type: 'success', title: 'Avatar', message: 'Profile picture uploaded' });
    } catch (e) {
      console.error(e);
      addNotification({ type: 'error', title: 'Avatar', message: 'Failed to upload image' });
    }
  };

  const connectMetamask = async () => {
    try {
      if (!window.ethereum) {
        addNotification({ type: 'error', title: 'Wallet', message: 'MetaMask not found' });
        return;
      }
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const address = accounts[0];
      setEditProfile(prev => ({ ...prev, walletAddress: address }));
      addNotification({ type: 'success', title: 'Wallet', message: 'Wallet connected' });
    } catch (e) {
      addNotification({ type: 'error', title: 'Wallet', message: 'Failed to connect wallet' });
    }
  };

  const logoutOtherDevices = async () => {
    try {
      await updateDoc(doc(db, 'users', currentUser.uid), { forceLogoutAt: new Date() });
      addNotification({ type: 'success', title: 'Sessions', message: 'Forced logout for other devices' });
    } catch (e) {
      addNotification({ type: 'error', title: 'Sessions', message: 'Failed to trigger logout' });
    }
  };

  const generateApiKey = () => {
    const key = 'dlx_' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    setUserData(prev => ({ ...prev, apiKey: key }));
    addNotification({ type: 'success', title: 'API Key', message: 'API key generated' });
  };

  const saveApiKey = async () => {
    try {
      await updateDoc(doc(db, 'users', currentUser.uid), { apiKey: userData.apiKey, updatedAt: new Date() });
      addNotification({ type: 'success', title: 'API Key', message: 'API key saved' });
    } catch (e) {
      addNotification({ type: 'error', title: 'API Key', message: 'Failed to save API key' });
    }
  };

  const deleteAccount = async () => {
    const first = window.confirm('Delete your account? This cannot be undone.');
    if (!first) return;
    const second = window.confirm('Are you absolutely sure? All data will be removed.');
    if (!second) return;
    try {
      await deleteDoc(doc(db, 'users', currentUser.uid));
      await deleteUser(auth.currentUser);
      addNotification({ type: 'success', title: 'Account', message: 'Account deleted' });
      window.location.href = '/';
    } catch (e) {
      console.error(e);
      addNotification({ type: 'error', title: 'Account', message: 'Failed to delete account' });
    }
  };

  const downloadMyData = async () => {
    try {
      const snap = await getDoc(doc(db, 'users', currentUser.uid));
      const json = JSON.stringify(snap.data() || {}, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `digilinex_user_${currentUser.uid}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      addNotification({ type: 'error', title: 'Export', message: 'Failed to download data' });
    }
  };

  const version = process.env.REACT_APP_VERSION || '1.0.0';

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6">
          <Card>
            <div className="p-6">Loading settings...</div>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle size="medium">Settings</CardTitle>
                <CardSubtitle>Manage your account and preferences</CardSubtitle>
              </CardHeader>
              <div className="space-y-2">
                {sections.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveSection(id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      activeSection === id ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </Card>
          </aside>

          {/* Content */}
          <section className="lg:col-span-9 space-y-6">
            {/* Account Settings */}
            {activeSection === 'account' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <Card>
                  <CardHeader divider={true}>
                    <div className="flex items-center gap-3">
                      <ShieldCheckIcon className="w-5 h-5 text-green-400" />
                      <CardTitle size="medium">Account Verification</CardTitle>
                    </div>
                    <CardSubtitle>Verify your email and phone</CardSubtitle>
                  </CardHeader>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-2">
                    <div>
                      <p className="text-sm text-gray-300 mb-2">Email</p>
                      <div className="flex items-center gap-3">
                        <span className="text-white">{currentUser.email}</span>
                        {emailVerified ? (
                          <span className="text-green-400 text-sm">✅ Verified</span>
                        ) : (
                          <Button variant="outline" onClick={sendEmailVerify}>Send Verification</Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-300 mb-2">Phone Number</p>
                      <div className="space-y-2">
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Enter phone number"
                          className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        />
                        <div className="flex items-center gap-2">
                          {phoneVerified ? (
                            <span className="text-green-400 text-sm">✅ Verified</span>
                          ) : (
                            <>
                              <Button variant="secondary" onClick={generatePhoneOtp}>Send OTP</Button>
                              <input
                                type="text"
                                value={enteredPhoneOtp}
                                onChange={(e) => setEnteredPhoneOtp(e.target.value)}
                                placeholder="Enter OTP"
                                className="flex-1 px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                              />
                              <PrimaryButton onClick={verifyPhoneOtp}>Verify</PrimaryButton>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card>
                  <CardHeader divider={true}>
                    <div className="flex items-center gap-3">
                      <KeyIcon className="w-5 h-5 text-cyan-400" />
                      <CardTitle size="medium">Password & 2FA</CardTitle>
                    </div>
                    <CardSubtitle>Manage your security</CardSubtitle>
                  </CardHeader>
                  <div className="space-y-4 p-2">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input type="password" placeholder="Old Password" className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white" />
                      <input id="newPwd" type="password" placeholder="New Password" className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white" />
                      <input id="confirmPwd" type="password" placeholder="Confirm" className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white" />
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <PrimaryButton onClick={() => {
                        const newPwd = document.getElementById('newPwd')?.value || '';
                        const confirmPwd = document.getElementById('confirmPwd')?.value || '';
                        if (!newPwd || newPwd !== confirmPwd) {
                          addNotification({ type: 'error', title: 'Password', message: 'Passwords do not match' });
                          return;
                        }
                        changePassword('', newPwd);
                      }}>Change Password</PrimaryButton>
                      <SecondaryButton onClick={forgotPassword}>Forgot Password</SecondaryButton>
                      <Button variant={preferences.twoFactorEnabled ? 'success' : 'outline'} onClick={toggle2FA}>
                        {preferences.twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Preferences */}
            {activeSection === 'preferences' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <Card>
                  <CardHeader divider={true}>
                    <div className="flex items-center gap-3">
                      <Cog6ToothIcon className="w-5 h-5 text-cyan-400" />
                      <CardTitle size="medium">Preferences</CardTitle>
                    </div>
                    <CardSubtitle>Theme, language and notifications</CardSubtitle>
                  </CardHeader>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-2">
                    <div className="space-y-3">
                      <p className="text-sm text-gray-300">Theme</p>
                      <Button variant="secondary" onClick={handleThemeToggle}>{themeCtx.isDark ? 'Switch to Light' : 'Switch to Dark'}</Button>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm text-gray-300">Language</p>
                      <select
                        value={preferences.language}
                        onChange={(e) => savePreferences({ ...preferences, language: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                      >
                        <option value="en">English</option>
                        <option value="hi">Hindi</option>
                        <option value="es">Spanish</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm text-gray-300">Notifications</p>
                      <div className="space-y-2">
                        {['email','sms','push'].map((k) => (
                          <label key={k} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={preferences.notifications[k]}
                              onChange={(e) => savePreferences({
                                ...preferences,
                                notifications: { ...preferences.notifications, [k]: e.target.checked }
                              })}
                            />
                            <span className="text-gray-300 capitalize">{k}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm text-gray-300">Privacy</p>
                      <div className="space-y-2">
                        {['profileVisible','showEmail','showPhone'].map((k) => (
                          <label key={k} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={preferences.privacy[k]}
                              onChange={(e) => savePreferences({
                                ...preferences,
                                privacy: { ...preferences.privacy, [k]: e.target.checked }
                              })}
                            />
                            <span className="text-gray-300">{k.replace(/([A-Z])/g, ' $1')}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Profile Customization */}
            {activeSection === 'profile' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <Card>
                  <CardHeader divider={true}>
                    <div className="flex items-center gap-3">
                      <UserCircleIcon className="w-5 h-5 text-purple-400" />
                      <CardTitle size="medium">Profile</CardTitle>
                    </div>
                    <CardSubtitle>Customize your profile</CardSubtitle>
                  </CardHeader>
                  <div className="space-y-4 p-2">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gray-700 overflow-hidden">
                        {editProfile.photoURL ? (
                          <img src={editProfile.photoURL} alt="avatar" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-2xl">👤</div>
                        )}
                      </div>
                      <input type="file" accept="image/*" onChange={(e) => uploadAvatar(e.target.files?.[0])} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={editProfile.displayName}
                        onChange={(e) => setEditProfile(prev => ({ ...prev, displayName: e.target.value }))}
                        placeholder="Display Name"
                        className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                      />
                      <input
                        type="text"
                        value={editProfile.username}
                        onChange={(e) => setEditProfile(prev => ({ ...prev, username: e.target.value }))}
                        placeholder="Username"
                        className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                      />
                    </div>
                    <textarea
                      value={editProfile.bio}
                      onChange={(e) => setEditProfile(prev => ({ ...prev, bio: e.target.value }))}
                      placeholder="Bio"
                      className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={editProfile.social.twitter}
                        onChange={(e) => setEditProfile(prev => ({ ...prev, social: { ...prev.social, twitter: e.target.value } }))}
                        placeholder="Twitter"
                        className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                      />
                      <input
                        type="text"
                        value={editProfile.social.telegram}
                        onChange={(e) => setEditProfile(prev => ({ ...prev, social: { ...prev.social, telegram: e.target.value } }))}
                        placeholder="Telegram"
                        className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                      />
                      <input
                        type="text"
                        value={editProfile.social.linkedin}
                        onChange={(e) => setEditProfile(prev => ({ ...prev, social: { ...prev.social, linkedin: e.target.value } }))}
                        placeholder="LinkedIn"
                        className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                      />
                      <input
                        type="text"
                        value={editProfile.social.github}
                        onChange={(e) => setEditProfile(prev => ({ ...prev, social: { ...prev.social, github: e.target.value } }))}
                        placeholder="GitHub"
                        className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <Button variant="secondary" onClick={connectMetamask}>Connect MetaMask</Button>
                      {editProfile.walletAddress && (
                        <span className="text-xs text-gray-300 break-all">{editProfile.walletAddress}</span>
                      )}
                    </div>
                    <div className="flex gap-3">
                      <PrimaryButton onClick={saveProfile} loading={saving}>Save Profile</PrimaryButton>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Security & Connections */}
            {activeSection === 'security' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <Card>
                  <CardHeader divider={true}>
                    <div className="flex items-center gap-3">
                      <KeyIcon className="w-5 h-5 text-yellow-400" />
                      <CardTitle size="medium">Sessions & Connections</CardTitle>
                    </div>
                    <CardSubtitle>Manage sessions and API keys</CardSubtitle>
                  </CardHeader>
                  <div className="space-y-4 p-2">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800 border border-gray-700">
                      <div>
                        <p className="text-white font-medium">Active Sessions</p>
                        <p className="text-gray-400 text-sm">Current device: {navigator.platform}</p>
                      </div>
                      <SecondaryButton onClick={logoutOtherDevices}>Logout Others</SecondaryButton>
                    </div>
                    <div className="p-3 rounded-lg bg-gray-800 border border-gray-700">
                      <p className="text-white font-medium mb-2">API Key</p>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={userData.apiKey || ''}
                          onChange={(e) => setUserData(prev => ({ ...prev, apiKey: e.target.value }))}
                          placeholder="Generate an API key"
                          className="flex-1 px-3 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white"
                        />
                        <Button variant="outline" onClick={generateApiKey}>Generate</Button>
                        <PrimaryButton onClick={saveApiKey}>Save</PrimaryButton>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Other Features */}
            {activeSection === 'other' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <Card>
                  <CardHeader divider={true}>
                    <div className="flex items-center gap-3">
                      <DocumentDuplicateIcon className="w-5 h-5 text-blue-400" />
                      <CardTitle size="medium">Other</CardTitle>
                    </div>
                    <CardSubtitle>Data and utilities</CardSubtitle>
                  </CardHeader>
                  <div className="space-y-4 p-2">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-red-900/20 border border-red-700">
                      <div>
                        <p className="text-white font-medium">Delete My Account</p>
                        <p className="text-gray-400 text-sm">This action is irreversible</p>
                      </div>
                      <DangerButton onClick={deleteAccount}>Delete</DangerButton>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800 border border-gray-700">
                      <div>
                        <p className="text-white font-medium">Download My Data</p>
                        <p className="text-gray-400 text-sm">Export profile data (JSON)</p>
                      </div>
                      <Button variant="secondary" onClick={downloadMyData}>Download</Button>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800 border border-gray-700">
                      <div>
                        <p className="text-white font-medium">Invite & Earn</p>
                        <p className="text-gray-400 text-sm">Share your referral link</p>
                      </div>
                      <Link to="/referrals" className="px-4 py-2 rounded-lg bg-cyan-600 text-white">Open Referrals</Link>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800 border border-gray-700">
                      <div>
                        <p className="text-white font-medium">Version & Bug Report</p>
                        <p className="text-gray-400 text-sm">Version: {version}</p>
                      </div>
                      <Link to="/support-tickets" className="px-4 py-2 rounded-lg bg-purple-600 text-white">Report a Bug</Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;