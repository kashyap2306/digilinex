// Commission Service for handling referral earnings and wallet updates
import { db } from '../firebase/config';
import { doc, updateDoc, addDoc, collection, getDoc, increment } from 'firebase/firestore';

// Commission rates for different services
const COMMISSION_RATES = {
  'web-development': 0.25,      // 25%
  'digital-marketing': 0.20,    // 20%
  'seo-services': 0.30,         // 30%
  'e-commerce': 0.22,           // 22%
  'mobile-app': 0.28,           // 28%
  'ui-ux-design': 0.24,         // 24%
  'content-writing': 0.18,      // 18%
  'social-media': 0.20,         // 20%
  'default': 0.20               // Default 20%
};

// Current conversion rate (in real app, this would be fetched from API)
const USDT_TO_INR_RATE = 83.25;

/**
 * Calculate commission for a service purchase
 * @param {string} serviceId - The service that was purchased
 * @param {number} orderAmount - The order amount in INR
 * @returns {Object} Commission breakdown
 */
export const calculateCommission = (serviceId, orderAmount) => {
  const rate = COMMISSION_RATES[serviceId] || COMMISSION_RATES.default;
  const totalCommission = orderAmount * rate;
  
  // Split commission: 70% INR, 30% USDT equivalent
  const inrCommission = totalCommission * 0.7;
  const usdtCommission = (totalCommission * 0.3) / USDT_TO_INR_RATE;
  
  return {
    totalCommission,
    inrCommission,
    usdtCommission,
    rate,
    conversionRate: USDT_TO_INR_RATE
  };
};

/**
 * Process referral commission when a purchase is made
 * @param {string} referralCode - The referral code used
 * @param {string} serviceId - The service purchased
 * @param {number} orderAmount - Order amount in INR
 * @param {string} orderId - Order ID for tracking
 * @param {string} buyerUserId - User who made the purchase
 * @returns {Promise<Object>} Commission processing result
 */
export const processReferralCommission = async (referralCode, serviceId, orderAmount, orderId, buyerUserId) => {
  try {
    // Find the affiliate user by referral code
    const affiliateUser = await findAffiliateByReferralCode(referralCode);
    
    if (!affiliateUser) {
      console.log('No affiliate found for referral code:', referralCode);
      return { success: false, error: 'Invalid referral code' };
    }

    // Check if affiliate is approved
    if (!affiliateUser.isAffiliateApproved) {
      console.log('Affiliate not approved:', affiliateUser.id);
      return { success: false, error: 'Affiliate not approved' };
    }

    // Calculate commission
    const commission = calculateCommission(serviceId, orderAmount);
    
    // Update affiliate's wallet
    await updateAffiliateWallet(affiliateUser.id, commission);
    
    // Create transaction record
    const transactionId = await createCommissionTransaction({
      affiliateUserId: affiliateUser.id,
      buyerUserId,
      orderId,
      serviceId,
      orderAmount,
      commission,
      referralCode
    });

    // Send notification to affiliate (optional)
    await sendCommissionNotification(affiliateUser.id, commission, serviceId);

    return {
      success: true,
      affiliateUserId: affiliateUser.id,
      commission,
      transactionId
    };

  } catch (error) {
    console.error('Error processing referral commission:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Find affiliate user by referral code
 * @param {string} referralCode - The referral code
 * @returns {Promise<Object|null>} Affiliate user data
 */
const findAffiliateByReferralCode = async (referralCode) => {
  try {
    // In a real app, you'd query the users collection
    // For now, we'll simulate this with mock data
    const mockAffiliates = {
      'DIGI001': {
        id: 'user123',
        email: 'affiliate@example.com',
        name: 'John Doe',
        referralCode: 'DIGI001',
        isAffiliateApproved: true,
        affiliateStatus: 'approved'
      },
      'DIGI002': {
        id: 'user456',
        email: 'affiliate2@example.com',
        name: 'Jane Smith',
        referralCode: 'DIGI002',
        isAffiliateApproved: true,
        affiliateStatus: 'approved'
      }
    };

    return mockAffiliates[referralCode] || null;
  } catch (error) {
    console.error('Error finding affiliate:', error);
    return null;
  }
};

/**
 * Update affiliate's wallet with commission
 * @param {string} affiliateUserId - Affiliate user ID
 * @param {Object} commission - Commission breakdown
 */
const updateAffiliateWallet = async (affiliateUserId, commission) => {
  try {
    // In a real app, you'd update the user's wallet in Firestore
    // For now, we'll simulate this
    console.log(`Updating wallet for user ${affiliateUserId}:`, {
      inrCommission: commission.inrCommission,
      usdtCommission: commission.usdtCommission
    });

    // Simulate wallet update
    const walletUpdate = {
      inrBalance: increment(commission.inrCommission),
      usdtBalance: increment(commission.usdtCommission),
      totalEarningsInr: increment(commission.inrCommission),
      totalEarningsUsdt: increment(commission.usdtCommission),
      lastCommissionDate: new Date(),
      totalCommissions: increment(1)
    };

    // In real implementation:
    // const userRef = doc(db, 'users', affiliateUserId);
    // await updateDoc(userRef, walletUpdate);

    return true;
  } catch (error) {
    console.error('Error updating affiliate wallet:', error);
    throw error;
  }
};

/**
 * Create a commission transaction record
 * @param {Object} transactionData - Transaction details
 * @returns {Promise<string>} Transaction ID
 */
const createCommissionTransaction = async (transactionData) => {
  try {
    const transaction = {
      type: 'commission',
      status: 'completed',
      affiliateUserId: transactionData.affiliateUserId,
      buyerUserId: transactionData.buyerUserId,
      orderId: transactionData.orderId,
      serviceId: transactionData.serviceId,
      serviceName: getServiceName(transactionData.serviceId),
      orderAmount: transactionData.orderAmount,
      commissionRate: transactionData.commission.rate,
      totalCommission: transactionData.commission.totalCommission,
      inrAmount: transactionData.commission.inrCommission,
      usdtAmount: transactionData.commission.usdtCommission,
      conversionRate: transactionData.commission.conversionRate,
      referralCode: transactionData.referralCode,
      createdAt: new Date(),
      description: `Commission from ${getServiceName(transactionData.serviceId)} purchase`
    };

    // In real implementation:
    // const docRef = await addDoc(collection(db, 'transactions'), transaction);
    // return docRef.id;

    // For now, return a mock transaction ID
    const mockTransactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    console.log('Created commission transaction:', mockTransactionId, transaction);
    
    return mockTransactionId;
  } catch (error) {
    console.error('Error creating commission transaction:', error);
    throw error;
  }
};

/**
 * Send commission notification to affiliate
 * @param {string} affiliateUserId - Affiliate user ID
 * @param {Object} commission - Commission details
 * @param {string} serviceId - Service ID
 */
const sendCommissionNotification = async (affiliateUserId, commission, serviceId) => {
  try {
    const notification = {
      userId: affiliateUserId,
      type: 'commission_earned',
      title: 'Commission Earned!',
      message: `You earned ₹${commission.inrCommission.toFixed(2)} + ${commission.usdtCommission.toFixed(4)} USDT from ${getServiceName(serviceId)} referral`,
      data: {
        inrAmount: commission.inrCommission,
        usdtAmount: commission.usdtCommission,
        serviceId,
        serviceName: getServiceName(serviceId)
      },
      read: false,
      createdAt: new Date()
    };

    // In real implementation:
    // await addDoc(collection(db, 'notifications'), notification);
    
    console.log('Commission notification sent:', notification);
  } catch (error) {
    console.error('Error sending commission notification:', error);
  }
};

/**
 * Get service name by ID
 * @param {string} serviceId - Service ID
 * @returns {string} Service name
 */
const getServiceName = (serviceId) => {
  const serviceNames = {
    'web-development': 'Web Development',
    'digital-marketing': 'Digital Marketing',
    'seo-services': 'SEO Services',
    'e-commerce': 'E-commerce Solutions',
    'mobile-app': 'Mobile App Development',
    'ui-ux-design': 'UI/UX Design',
    'content-writing': 'Content Writing',
    'social-media': 'Social Media Management'
  };
  
  return serviceNames[serviceId] || 'Digital Service';
};

/**
 * Get commission statistics for an affiliate
 * @param {string} affiliateUserId - Affiliate user ID
 * @returns {Promise<Object>} Commission statistics
 */
export const getCommissionStats = async (affiliateUserId) => {
  try {
    // In real app, query transactions collection
    // For now, return mock data
    return {
      totalCommissions: 15,
      totalEarningsInr: 45230.75,
      totalEarningsUsdt: 542.30,
      thisMonthInr: 8750.00,
      thisMonthUsdt: 105.25,
      pendingCommissionsInr: 2340.00,
      pendingCommissionsUsdt: 28.50,
      averageCommissionRate: 0.23,
      topPerformingService: 'web-development',
      lastCommissionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
    };
  } catch (error) {
    console.error('Error getting commission stats:', error);
    return null;
  }
};

/**
 * Simulate a service purchase with referral
 * This function simulates what happens when someone buys a service using a referral link
 * @param {Object} purchaseData - Purchase details
 * @returns {Promise<Object>} Purchase result
 */
export const simulateServicePurchase = async (purchaseData) => {
  const { serviceId, amount, buyerUserId, referralCode } = purchaseData;
  
  try {
    // Create order (simulated)
    const orderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    console.log('Processing service purchase:', {
      orderId,
      serviceId,
      amount,
      buyerUserId,
      referralCode
    });

    // Process referral commission if referral code exists
    let commissionResult = null;
    if (referralCode) {
      commissionResult = await processReferralCommission(
        referralCode,
        serviceId,
        amount,
        orderId,
        buyerUserId
      );
    }

    return {
      success: true,
      orderId,
      amount,
      serviceId,
      commissionProcessed: !!commissionResult?.success,
      commissionResult
    };

  } catch (error) {
    console.error('Error processing service purchase:', error);
    return { success: false, error: error.message };
  }
};

export default {
  calculateCommission,
  processReferralCommission,
  getCommissionStats,
  simulateServicePurchase,
  COMMISSION_RATES,
  USDT_TO_INR_RATE
};