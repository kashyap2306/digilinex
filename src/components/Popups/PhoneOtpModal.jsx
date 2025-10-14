import React, { useEffect, useRef, useState } from 'react';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth, db } from '../../firebase/config';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

const PhoneOtpModal = ({ isOpen, initialPhone = '', onVerified, onClose }) => {
  const [phone, setPhone] = useState(initialPhone || '');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('enter'); // enter -> sent -> verify
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const confirmationResultRef = useRef(null);
  const recaptchaRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setStep('enter');
    setOtp('');
    // Prepare recaptcha on open
    if (!recaptchaRef.current) {
      try {
        recaptchaRef.current = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible',
        });
      } catch (e) {
        // fallback to visible if invisible already exists
        try {
          recaptchaRef.current = new RecaptchaVerifier(auth, 'recaptcha-container', {
            size: 'normal',
          });
        } catch (_) {}
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const sendOtp = async () => {
    setError('');
    if (!phone) {
      setError('Please enter a valid phone number including country code.');
      return;
    }
    try {
      setIsSending(true);
      const appVerifier = recaptchaRef.current;
      confirmationResultRef.current = await signInWithPhoneNumber(auth, phone, appVerifier);
      setStep('sent');
    } catch (e) {
      setError(e?.message || 'Failed to send OTP.');
    } finally {
      setIsSending(false);
    }
  };

  const verifyOtp = async () => {
    setError('');
    if (!otp) {
      setError('Please enter the OTP.');
      return;
    }
    try {
      setIsVerifying(true);
      const result = await confirmationResultRef.current.confirm(otp);
      const user = result.user;
      // Create user doc if not exists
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
          isVerified: false,
          avatar: user.photoURL || '',
          bio: '',
          location: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
          authMethod: 'phone',
        });
      }
      onVerified(user);
    } catch (e) {
      setError(e?.message || 'Failed to verify OTP.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-md rounded-xl bg-gray-900 border border-gray-700 shadow-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-2">Phone Verification</h3>
        <p className="text-sm text-gray-400 mb-4">
          Verify your phone number to continue.
        </p>

        <div id="recaptcha-container" className="mb-4" />

        {step === 'enter' && (
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +1 555 123 4567"
              className="w-full px-4 py-3 rounded-lg border transition-colors border-gray-600 bg-gray-800 text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <button
              onClick={sendOtp}
              className="mt-4 w-full px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isSending}
            >
              {isSending ? 'Sending...' : 'Send OTP'}
            </button>
          </div>
        )}

        {step === 'sent' && (
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Enter OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter the verification code"
              className="w-full px-4 py-3 rounded-lg border transition-colors border-gray-600 bg-gray-800 text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <button
              onClick={verifyOtp}
              className="mt-4 w-full px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white"
              disabled={isVerifying}
            >
              {isVerifying ? 'Verifying...' : 'Verify'}
            </button>
            <button
              onClick={() => setStep('enter')}
              className="mt-2 w-full px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              Resend OTP
            </button>
          </div>
        )}

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhoneOtpModal;