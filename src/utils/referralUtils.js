// Utility functions for referral system

// Generate a unique referral code
export const generateReferralCode = (name, uid) => {
  const namePrefix = name.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 3);
  const uidSuffix = uid.slice(-4).toUpperCase();
  const randomSuffix = Math.random().toString(36).substring(2, 5).toUpperCase();
  
  return `${namePrefix}${uidSuffix}${randomSuffix}`;
};

// Generate referral link
export const generateReferralLink = (referralCode, userId = null, baseUrl) => {
  // Prefer current origin; fallback to production domain
  let host = baseUrl;
  try {
    if (!host) {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      host = origin && origin.includes('localhost') ? 'http://localhost:3000' : 'https://digilinex.com';
    }
  } catch (e) {
    host = 'https://digilinex.com';
  }
  // Spec: use `ref=<userId>` for user-based links, otherwise `ref=<referralCode>`
  const refParam = userId ? `ref=${userId}` : `ref=${referralCode}`;
  return `${host}/signup?${refParam}`;
};

// Extract referral code from URL
export const extractReferralCode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('ref');
};

// Store referral code in localStorage for signup
export const storeReferralCode = (referralCode) => {
  if (referralCode) {
    localStorage.setItem('referralCode', referralCode);
  }
};

// Get stored referral code
export const getStoredReferralCode = () => {
  return localStorage.getItem('referralCode');
};

// Clear stored referral code
export const clearStoredReferralCode = () => {
  localStorage.removeItem('referralCode');
};

// Calculate commission amount
export const calculateCommission = (orderAmount, commissionPercentage) => {
  return (orderAmount * commissionPercentage) / 100;
};

// Format currency
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
};

// Calculate tax amount
export const calculateTax = (amount, taxPercentage = 18) => {
  return (amount * taxPercentage) / 100;
};

// Calculate total with tax
export const calculateTotalWithTax = (amount, taxPercentage = 18) => {
  const tax = calculateTax(amount, taxPercentage);
  return amount + tax;
};

// Validate referral code format
export const isValidReferralCode = (code) => {
  // Format: DLX{USER_ID}; allow any number of digits
  const regex = /^DLX\d+$/;
  return regex.test(code.toUpperCase());
};

// Generate user level based on referrals and earnings
export const calculateUserLevel = (totalReferrals, totalEarnings) => {
  if (totalReferrals >= 100 || totalEarnings >= 100000) {
    return 'Diamond';
  } else if (totalReferrals >= 50 || totalEarnings >= 50000) {
    return 'Gold';
  } else if (totalReferrals >= 20 || totalEarnings >= 20000) {
    return 'Silver';
  } else if (totalReferrals >= 5 || totalEarnings >= 5000) {
    return 'Bronze';
  }
  return 'Starter';
};

// Get level color for UI
// export const getLevelColor = (level) => {
//   const colors = {
//     'Diamond': 'text-purple-600 bg-purple-100',
//     'Gold': 'text-yellow-600 bg-yellow-100',
//     'Silver': 'text-gray-600 bg-gray-100',
//     'Bronze': 'text-orange-600 bg-orange-100',
//     'Starter': 'text-green-600 bg-green-100'
//   };
//   return colors[level] || colors['Starter'];
// };

// Copy text to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    return true;
  }
};

// Share referral link
export const shareReferralLink = async (referralLink, title = 'Join DigiLinex') => {
  const shareData = {
    title: title,
    text: 'Join DigiLinex and start earning commissions on digital services!',
    url: referralLink
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return true;
    } else {
      // Fallback to copying to clipboard
      await copyToClipboard(referralLink);
      return true;
    }
  } catch (err) {
    console.error('Error sharing:', err);
    return false;
  }
};

// Get level benefits
// export const getLevelBenefits = (level) => {
//   const benefits = {
//     'Diamond': [
//       '15% commission on all referrals',
//       'Priority customer support',
//       'Exclusive Diamond member events',
//       'Advanced analytics dashboard',
//       'Custom referral codes',
//       'Monthly bonus rewards'
//     ],
//     'Gold': [
//       '12% commission on all referrals',
//       'Priority customer support',
//       'Gold member events',
//       'Enhanced analytics dashboard',
//       'Custom referral codes'
//     ],
//     'Silver': [
//       '10% commission on all referrals',
//       'Priority customer support',
//       'Silver member events',
//       'Basic analytics dashboard'
//     ],
//     'Bronze': [
//       '8% commission on all referrals',
//       'Email support priority',
//       'Bronze member events'
//     ],
//     'Starter': [
//       '5% commission on all referrals',
//       'Standard customer support'
//     ]
//   };
  
//   return benefits[level] || benefits['Starter'];
// };

// Get referral statistics summary
export const getReferralStats = (referrals = [], commissions = []) => {
  const totalReferrals = referrals.length;
  const activeReferrals = referrals.filter(ref => ref.hasPurchased).length;
  const totalEarnings = commissions.reduce((sum, comm) => sum + (comm.amount || 0), 0);
  const pendingCommissions = commissions
    .filter(comm => comm.status === 'pending')
    .reduce((sum, comm) => sum + (comm.amount || 0), 0);
  
  const conversionRate = totalReferrals > 0 ? (activeReferrals / totalReferrals) * 100 : 0;
  
  return {
    totalReferrals,
    activeReferrals,
    totalEarnings,
    pendingCommissions,
    conversionRate: Math.round(conversionRate * 100) / 100,
  };
};

// Format date for display
export const formatDate = (date) => {
  if (!date) return 'N/A';
  
  let dateObj;
  if (date.toDate && typeof date.toDate === 'function') {
    dateObj = date.toDate();
  } else if (date instanceof Date) {
    dateObj = date;
  } else {
    dateObj = new Date(date);
  }
  
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Get time ago string
export const getTimeAgo = (date) => {
  if (!date) return 'Unknown';
  
  let dateObj;
  if (date.toDate && typeof date.toDate === 'function') {
    dateObj = date.toDate();
  } else if (date instanceof Date) {
    dateObj = date;
  } else {
    dateObj = new Date(date);
  }
  
  const now = new Date();
  const diffInSeconds = Math.floor((now - dateObj) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)}mo ago`;
  return `${Math.floor(diffInSeconds / 31536000)}y ago`;
};