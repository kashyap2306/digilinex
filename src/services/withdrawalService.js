// Withdrawal Service for handling withdrawal requests and admin approvals
import { db } from '../firebase/config';
import { doc, updateDoc, addDoc, collection, getDoc, getDocs, query, where, orderBy, increment } from 'firebase/firestore';

/**
 * Submit a withdrawal request
 * @param {Object} withdrawalData - Withdrawal request data
 * @returns {Promise<Object>} Withdrawal request result
 */
export const submitWithdrawalRequest = async (withdrawalData) => {
  try {
    const {
      userId,
      amount,
      currency, // 'INR' or 'USDT'
      method, // 'bank', 'upi', 'crypto'
      accountDetails,
      userWalletBalance
    } = withdrawalData;

    // Validate withdrawal amount
    const validation = validateWithdrawal(amount, currency, userWalletBalance);
    if (!validation.isValid) {
      return { success: false, error: validation.error };
    }

    // Calculate fees
    const fees = calculateWithdrawalFees(amount, currency, method);
    const netAmount = amount - fees.totalFee;

    // Create withdrawal request
    const withdrawalRequest = {
      userId,
      amount,
      currency,
      method,
      accountDetails,
      fees: fees.totalFee,
      processingFee: fees.processingFee,
      networkFee: fees.networkFee,
      netAmount,
      status: 'pending',
      requestedAt: new Date(),
      processedAt: null,
      processedBy: null,
      adminNotes: '',
      transactionHash: null, // For crypto withdrawals
      bankReference: null, // For bank transfers
      estimatedProcessingTime: getEstimatedProcessingTime(method),
      metadata: {
        userAgent: navigator.userAgent,
        ipAddress: 'xxx.xxx.xxx.xxx', // In real app, get from server
        requestSource: 'web'
      }
    };

    // In real implementation:
    // const docRef = await addDoc(collection(db, 'withdrawalRequests'), withdrawalRequest);
    // const withdrawalId = docRef.id;

    // For now, create mock withdrawal ID
    const withdrawalId = `wd_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    console.log('Withdrawal request created:', withdrawalId, withdrawalRequest);

    // Create transaction record
    await createWithdrawalTransaction({
      withdrawalId,
      userId,
      amount,
      currency,
      method,
      status: 'pending',
      fees: fees.totalFee
    });

    // Send notification to user
    await sendWithdrawalNotification(userId, 'request_submitted', {
      withdrawalId,
      amount,
      currency,
      method
    });

    // Notify admins
    await notifyAdminsOfNewWithdrawal(withdrawalId, withdrawalRequest);

    return {
      success: true,
      withdrawalId,
      amount,
      currency,
      method,
      fees: fees.totalFee,
      netAmount,
      estimatedProcessingTime: withdrawalRequest.estimatedProcessingTime,
      status: 'pending'
    };

  } catch (error) {
    console.error('Error submitting withdrawal request:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Validate withdrawal request
 * @param {number} amount - Withdrawal amount
 * @param {string} currency - Currency (INR/USDT)
 * @param {Object} walletBalance - User's wallet balance
 * @returns {Object} Validation result
 */
const validateWithdrawal = (amount, currency, walletBalance) => {
  const limits = getWithdrawalLimits(currency);
  
  // Check minimum amount
  if (amount < limits.min) {
    return {
      isValid: false,
      error: `Minimum withdrawal amount is ${currency === 'INR' ? '₹' : ''}${limits.min}${currency === 'USDT' ? ' USDT' : ''}`
    };
  }

  // Check maximum amount
  if (amount > limits.max) {
    return {
      isValid: false,
      error: `Maximum withdrawal amount is ${currency === 'INR' ? '₹' : ''}${limits.max}${currency === 'USDT' ? ' USDT' : ''}`
    };
  }

  // Check available balance
  const availableBalance = currency === 'INR' ? walletBalance.inr : walletBalance.usdt;
  if (amount > availableBalance) {
    return {
      isValid: false,
      error: `Insufficient balance. Available: ${currency === 'INR' ? '₹' : ''}${availableBalance.toFixed(currency === 'INR' ? 2 : 4)}${currency === 'USDT' ? ' USDT' : ''}`
    };
  }

  return { isValid: true };
};

/**
 * Get withdrawal limits for currency
 * @param {string} currency - Currency (INR/USDT)
 * @returns {Object} Withdrawal limits
 */
const getWithdrawalLimits = (currency) => {
  const limits = {
    INR: {
      min: 500,
      max: 50000,
      dailyLimit: 100000,
      monthlyLimit: 500000
    },
    USDT: {
      min: 10,
      max: 1000,
      dailyLimit: 2000,
      monthlyLimit: 10000
    }
  };

  return limits[currency] || limits.INR;
};

/**
 * Calculate withdrawal fees
 * @param {number} amount - Withdrawal amount
 * @param {string} currency - Currency
 * @param {string} method - Withdrawal method
 * @returns {Object} Fee breakdown
 */
const calculateWithdrawalFees = (amount, currency, method) => {
  const feeStructure = {
    INR: {
      bank: { percentage: 0.02, fixed: 10, min: 10, max: 100 }, // 2% + ₹10, min ₹10, max ₹100
      upi: { percentage: 0.01, fixed: 5, min: 5, max: 50 }      // 1% + ₹5, min ₹5, max ₹50
    },
    USDT: {
      crypto: { percentage: 0.005, fixed: 2, min: 2, max: 10 }  // 0.5% + 2 USDT, min 2, max 10
    }
  };

  const fee = feeStructure[currency]?.[method] || feeStructure.INR.bank;
  
  let processingFee = (amount * fee.percentage) + fee.fixed;
  processingFee = Math.max(fee.min, Math.min(processingFee, fee.max));

  const networkFee = method === 'crypto' ? 1 : 0; // Network fee for crypto

  return {
    processingFee,
    networkFee,
    totalFee: processingFee + networkFee
  };
};

/**
 * Get estimated processing time
 * @param {string} method - Withdrawal method
 * @returns {string} Processing time estimate
 */
const getEstimatedProcessingTime = (method) => {
  const processingTimes = {
    bank: '2-3 business days',
    upi: '1-2 hours',
    crypto: '30 minutes - 2 hours'
  };

  return processingTimes[method] || '1-3 business days';
};

/**
 * Create withdrawal transaction record
 * @param {Object} transactionData - Transaction details
 * @returns {Promise<string>} Transaction ID
 */
const createWithdrawalTransaction = async (transactionData) => {
  try {
    const transaction = {
      type: 'withdrawal',
      subType: 'request',
      status: transactionData.status,
      userId: transactionData.userId,
      withdrawalId: transactionData.withdrawalId,
      amount: transactionData.amount,
      currency: transactionData.currency,
      method: transactionData.method,
      fees: transactionData.fees,
      netAmount: transactionData.amount - transactionData.fees,
      createdAt: new Date(),
      description: `Withdrawal request - ${transactionData.amount} ${transactionData.currency} via ${transactionData.method}`
    };

    // In real implementation:
    // const docRef = await addDoc(collection(db, 'transactions'), transaction);
    // return docRef.id;

    const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    console.log('Withdrawal transaction created:', transactionId, transaction);
    
    return transactionId;
  } catch (error) {
    console.error('Error creating withdrawal transaction:', error);
    throw error;
  }
};

/**
 * Process withdrawal request (Admin function)
 * @param {string} withdrawalId - Withdrawal request ID
 * @param {string} action - 'approve' or 'reject'
 * @param {string} adminUserId - Admin user ID
 * @param {string} adminNotes - Admin notes
 * @param {Object} additionalData - Additional processing data
 * @returns {Promise<Object>} Processing result
 */
export const processWithdrawalRequest = async (withdrawalId, action, adminUserId, adminNotes = '', additionalData = {}) => {
  try {
    // Get withdrawal request
    const withdrawalRequest = await getWithdrawalRequest(withdrawalId);
    if (!withdrawalRequest) {
      return { success: false, error: 'Withdrawal request not found' };
    }

    if (withdrawalRequest.status !== 'pending') {
      return { success: false, error: 'Withdrawal request already processed' };
    }

    const updateData = {
      status: action === 'approve' ? 'approved' : 'rejected',
      processedAt: new Date(),
      processedBy: adminUserId,
      adminNotes
    };

    if (action === 'approve') {
      // For approved withdrawals, add processing details
      updateData.transactionHash = additionalData.transactionHash || null;
      updateData.bankReference = additionalData.bankReference || null;
      updateData.actualProcessingTime = new Date();

      // Deduct amount from user's wallet
      await deductFromUserWallet(withdrawalRequest.userId, withdrawalRequest.amount, withdrawalRequest.currency);
    }

    // Update withdrawal request
    // In real implementation:
    // const withdrawalRef = doc(db, 'withdrawalRequests', withdrawalId);
    // await updateDoc(withdrawalRef, updateData);

    console.log('Withdrawal request processed:', withdrawalId, updateData);

    // Create transaction record for the processing
    await createWithdrawalTransaction({
      withdrawalId,
      userId: withdrawalRequest.userId,
      amount: withdrawalRequest.amount,
      currency: withdrawalRequest.currency,
      method: withdrawalRequest.method,
      status: updateData.status,
      fees: withdrawalRequest.fees
    });

    // Send notification to user
    await sendWithdrawalNotification(withdrawalRequest.userId, action === 'approve' ? 'approved' : 'rejected', {
      withdrawalId,
      amount: withdrawalRequest.amount,
      currency: withdrawalRequest.currency,
      adminNotes
    });

    return {
      success: true,
      withdrawalId,
      status: updateData.status,
      processedAt: updateData.processedAt,
      adminNotes
    };

  } catch (error) {
    console.error('Error processing withdrawal request:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get withdrawal request by ID
 * @param {string} withdrawalId - Withdrawal ID
 * @returns {Promise<Object|null>} Withdrawal request data
 */
const getWithdrawalRequest = async (withdrawalId) => {
  try {
    // In real implementation:
    // const docRef = doc(db, 'withdrawalRequests', withdrawalId);
    // const docSnap = await getDoc(docRef);
    // return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;

    // Mock data for demonstration
    const mockWithdrawals = {
      'wd_123': {
        id: 'wd_123',
        userId: 'user123',
        amount: 5000,
        currency: 'INR',
        method: 'bank',
        status: 'pending',
        requestedAt: new Date(),
        fees: 110
      }
    };

    return mockWithdrawals[withdrawalId] || null;
  } catch (error) {
    console.error('Error getting withdrawal request:', error);
    return null;
  }
};

/**
 * Deduct amount from user's wallet
 * @param {string} userId - User ID
 * @param {number} amount - Amount to deduct
 * @param {string} currency - Currency
 */
const deductFromUserWallet = async (userId, amount, currency) => {
  try {
    const field = currency === 'INR' ? 'inrBalance' : 'usdtBalance';
    const withdrawnField = currency === 'INR' ? 'totalWithdrawnInr' : 'totalWithdrawnUsdt';

    const walletUpdate = {
      [field]: increment(-amount),
      [withdrawnField]: increment(amount),
      lastWithdrawalDate: new Date(),
      totalWithdrawals: increment(1)
    };

    // In real implementation:
    // const userRef = doc(db, 'users', userId);
    // await updateDoc(userRef, walletUpdate);

    console.log(`Deducted ${amount} ${currency} from user ${userId} wallet`);
  } catch (error) {
    console.error('Error deducting from user wallet:', error);
    throw error;
  }
};

/**
 * Send withdrawal notification to user
 * @param {string} userId - User ID
 * @param {string} type - Notification type
 * @param {Object} data - Notification data
 */
const sendWithdrawalNotification = async (userId, type, data) => {
  try {
    const notifications = {
      request_submitted: {
        title: 'Withdrawal Request Submitted',
        message: `Your withdrawal request for ${data.currency === 'INR' ? '₹' : ''}${data.amount}${data.currency === 'USDT' ? ' USDT' : ''} has been submitted and is under review.`
      },
      approved: {
        title: 'Withdrawal Approved',
        message: `Your withdrawal request for ${data.currency === 'INR' ? '₹' : ''}${data.amount}${data.currency === 'USDT' ? ' USDT' : ''} has been approved and is being processed.`
      },
      rejected: {
        title: 'Withdrawal Rejected',
        message: `Your withdrawal request for ${data.currency === 'INR' ? '₹' : ''}${data.amount}${data.currency === 'USDT' ? ' USDT' : ''} has been rejected. ${data.adminNotes || ''}`
      }
    };

    const notification = {
      userId,
      type: 'withdrawal_update',
      title: notifications[type].title,
      message: notifications[type].message,
      data,
      read: false,
      createdAt: new Date()
    };

    // In real implementation:
    // await addDoc(collection(db, 'notifications'), notification);
    
    console.log('Withdrawal notification sent:', notification);
  } catch (error) {
    console.error('Error sending withdrawal notification:', error);
  }
};

/**
 * Notify admins of new withdrawal request
 * @param {string} withdrawalId - Withdrawal ID
 * @param {Object} withdrawalData - Withdrawal data
 */
const notifyAdminsOfNewWithdrawal = async (withdrawalId, withdrawalData) => {
  try {
    // In real app, get admin users and send notifications
    console.log('New withdrawal request for admin review:', {
      withdrawalId,
      amount: withdrawalData.amount,
      currency: withdrawalData.currency,
      method: withdrawalData.method,
      userId: withdrawalData.userId
    });

    // Could send email, push notification, or in-app notification to admins
  } catch (error) {
    console.error('Error notifying admins:', error);
  }
};

/**
 * Get user's withdrawal history
 * @param {string} userId - User ID
 * @param {number} limit - Number of records to fetch
 * @returns {Promise<Array>} Withdrawal history
 */
export const getUserWithdrawalHistory = async (userId, limit = 20) => {
  try {
    // In real implementation:
    // const q = query(
    //   collection(db, 'withdrawalRequests'),
    //   where('userId', '==', userId),
    //   orderBy('requestedAt', 'desc'),
    //   limit(limit)
    // );
    // const querySnapshot = await getDocs(q);
    // return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    // Mock data for demonstration
    return [
      {
        id: 'wd_001',
        amount: 5000,
        currency: 'INR',
        method: 'bank',
        status: 'completed',
        requestedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        processedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        fees: 110,
        netAmount: 4890
      },
      {
        id: 'wd_002',
        amount: 25,
        currency: 'USDT',
        method: 'crypto',
        status: 'pending',
        requestedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        fees: 3,
        netAmount: 22
      }
    ];
  } catch (error) {
    console.error('Error getting withdrawal history:', error);
    return [];
  }
};

/**
 * Get all withdrawal requests for admin
 * @param {string} status - Filter by status (optional)
 * @param {number} limit - Number of records to fetch
 * @returns {Promise<Array>} Withdrawal requests
 */
export const getAllWithdrawalRequests = async (status = null, limit = 50) => {
  try {
    // In real implementation, query with filters
    // Mock data for admin panel
    return [
      {
        id: 'wd_001',
        userId: 'user123',
        userEmail: 'user@example.com',
        userName: 'John Doe',
        amount: 5000,
        currency: 'INR',
        method: 'bank',
        status: 'pending',
        requestedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        fees: 110,
        netAmount: 4890,
        accountDetails: {
          accountNumber: '****1234',
          ifsc: 'HDFC0001234',
          accountName: 'John Doe'
        }
      },
      {
        id: 'wd_002',
        userId: 'user456',
        userEmail: 'jane@example.com',
        userName: 'Jane Smith',
        amount: 25,
        currency: 'USDT',
        method: 'crypto',
        status: 'approved',
        requestedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
        processedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
        fees: 3,
        netAmount: 22,
        accountDetails: {
          walletAddress: '0x742d35Cc6634C0532925a3b8D4C9db4C4C4C4C4C',
          network: 'TRC20'
        }
      }
    ].filter(w => !status || w.status === status);
  } catch (error) {
    console.error('Error getting all withdrawal requests:', error);
    return [];
  }
};

export const getWithdrawalHistory = async (userId) => {
  try {
    // Mock withdrawal history data
    const mockHistory = [
      {
        id: 'wd_001',
        amount: 5000,
        currency: 'INR',
        method: 'bank_transfer',
        status: 'completed',
        requestedAt: new Date('2024-01-15'),
        processedAt: new Date('2024-01-16'),
        fees: 50,
        netAmount: 4950
      },
      {
        id: 'wd_002',
        amount: 100,
        currency: 'USDT',
        method: 'crypto_wallet',
        status: 'pending',
        requestedAt: new Date('2024-01-20'),
        fees: 2,
        netAmount: 98
      },
      {
        id: 'wd_003',
        amount: 3000,
        currency: 'INR',
        method: 'upi',
        status: 'rejected',
        requestedAt: new Date('2024-01-18'),
        processedAt: new Date('2024-01-19'),
        fees: 30,
        netAmount: 2970,
        adminNotes: 'Insufficient balance verification'
      }
    ];

    return {
      success: true,
      data: mockHistory
    };
  } catch (error) {
    console.error('Error fetching withdrawal history:', error);
    return {
      success: false,
      error: 'Failed to fetch withdrawal history'
    };
  }
};

export default {
  submitWithdrawalRequest,
  processWithdrawalRequest,
  getUserWithdrawalHistory,
  getAllWithdrawalRequests,
  getWithdrawalLimits,
  calculateWithdrawalFees,
  getWithdrawalHistory
};