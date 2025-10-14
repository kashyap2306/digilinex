import { 
  collection, 
  doc, 
  addDoc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp,
  increment,
  writeBatch,
  onSnapshot
} from 'firebase/firestore';
import { db } from './config';

// Collection names
export const COLLECTIONS = {
  USERS: 'users',
  SERVICES: 'services',
  DIGITAL_PRODUCTS: 'digitalProducts',
  ORDERS: 'orders',
  SUPPORT_TICKETS: 'supportTickets',
  TESTIMONIALS: 'testimonials',
  REFERRALS: 'referrals',
  COMMISSIONS: 'commissions',
  PAYMENTS: 'payments',
  AFFILIATE_REQUESTS: 'affiliateRequests',
  WALLET_WITHDRAWALS: 'walletWithdrawals'
};

// Users Collection Functions
export const createUser = async (userData) => {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userData.uid);
    await setDoc(userRef, {
      ...userData,
      joinedAt: serverTimestamp()
    });
    return { success: true, id: userData.uid };
  } catch (error) {
    console.error('Error creating user:', error);
    return { success: false, error: error.message };
  }
};

export const getUser = async (uid) => {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return { success: true, data: { id: userSnap.id, ...userSnap.data() } };
    } else {
      return { success: false, error: 'User not found' };
    }
  } catch (error) {
    console.error('Error getting user:', error);
    return { success: false, error: error.message };
  }
};

export const updateUser = async (uid, updateData) => {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, uid);
    await updateDoc(userRef, updateData);
    return { success: true };
  } catch (error) {
    console.error('Error updating user:', error);
    return { success: false, error: error.message };
  }
};

// Services Collection Functions
export const createService = async (serviceData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.SERVICES), {
      ...serviceData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating service:', error);
    return { success: false, error: error.message };
  }
};

export const getServices = async () => {
  try {
    const servicesRef = collection(db, COLLECTIONS.SERVICES);
    const querySnapshot = await getDocs(servicesRef);
    const services = [];
    querySnapshot.forEach((doc) => {
      services.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: services };
  } catch (error) {
    console.error('Error getting services:', error);
    return { success: false, error: error.message };
  }
};

export const getServicesByCategory = async (category) => {
  try {
    const servicesRef = collection(db, COLLECTIONS.SERVICES);
    const q = query(servicesRef, where('category', '==', category));
    const querySnapshot = await getDocs(q);
    const services = [];
    querySnapshot.forEach((doc) => {
      services.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: services };
  } catch (error) {
    console.error('Error getting services by category:', error);
    return { success: false, error: error.message };
  }
};

// Digital Products Collection Functions
export const createDigitalProduct = async (productData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.DIGITAL_PRODUCTS), {
      ...productData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating digital product:', error);
    return { success: false, error: error.message };
  }
};

export const getDigitalProducts = async () => {
  try {
    const productsRef = collection(db, COLLECTIONS.DIGITAL_PRODUCTS);
    const querySnapshot = await getDocs(productsRef);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: products };
  } catch (error) {
    console.error('Error getting digital products:', error);
    return { success: false, error: error.message };
  }
};

// Orders Collection Functions
export const createOrder = async (orderData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.ORDERS), {
      ...orderData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating order:', error);
    return { success: false, error: error.message };
  }
};

export const getUserOrders = async (userId) => {
  try {
    const ordersRef = collection(db, COLLECTIONS.ORDERS);
    const q = query(ordersRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: orders };
  } catch (error) {
    console.error('Error getting user orders:', error);
    return { success: false, error: error.message };
  }
};

export const updateOrderStatus = async (orderId, status) => {
  try {
    const orderRef = doc(db, COLLECTIONS.ORDERS, orderId);
    await updateDoc(orderRef, { status });
    return { success: true };
  } catch (error) {
    console.error('Error updating order status:', error);
    return { success: false, error: error.message };
  }
};

// Support Tickets Collection Functions
export const createSupportTicket = async (ticketData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.SUPPORT_TICKETS), {
      ...ticketData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating support ticket:', error);
    return { success: false, error: error.message };
  }
};

export const getUserSupportTickets = async (userId) => {
  try {
    const ticketsRef = collection(db, COLLECTIONS.SUPPORT_TICKETS);
    const q = query(ticketsRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const tickets = [];
    querySnapshot.forEach((doc) => {
      tickets.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: tickets };
  } catch (error) {
    console.error('Error getting user support tickets:', error);
    return { success: false, error: error.message };
  }
};

export const updateTicketStatus = async (ticketId, status) => {
  try {
    const ticketRef = doc(db, COLLECTIONS.SUPPORT_TICKETS, ticketId);
    await updateDoc(ticketRef, { status });
    return { success: true };
  } catch (error) {
    console.error('Error updating ticket status:', error);
    return { success: false, error: error.message };
  }
};

// Admin Functions
export const getAllOrders = async () => {
  try {
    const ordersRef = collection(db, COLLECTIONS.ORDERS);
    const q = query(ordersRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: orders };
  } catch (error) {
    console.error('Error getting all orders:', error);
    return { success: false, error: error.message };
  }
};

export const getAllSupportTickets = async () => {
  try {
    const ticketsRef = collection(db, COLLECTIONS.SUPPORT_TICKETS);
    const q = query(ticketsRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const tickets = [];
    querySnapshot.forEach((doc) => {
      tickets.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: tickets };
  } catch (error) {
    console.error('Error getting all support tickets:', error);
    return { success: false, error: error.message };
  }
};

// Testimonials Collection Functions
export const createTestimonial = async (testimonialData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.TESTIMONIALS), {
      ...testimonialData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating testimonial:', error);
    return { success: false, error: error.message };
  }
};

export const getTestimonials = async () => {
  try {
    const testimonialsRef = collection(db, COLLECTIONS.TESTIMONIALS);
    const q = query(testimonialsRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const testimonials = [];
    querySnapshot.forEach((doc) => {
      testimonials.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: testimonials };
  } catch (error) {
    console.error('Error getting testimonials:', error);
    return { success: false, error: error.message };
  }
};

export const getFeaturedTestimonials = async (limitCount = 3) => {
  try {
    const testimonialsRef = collection(db, COLLECTIONS.TESTIMONIALS);
    const q = query(
      testimonialsRef, 
      where('featured', '==', true),
      orderBy('rating', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    const testimonials = [];
    querySnapshot.forEach((doc) => {
      testimonials.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: testimonials };
  } catch (error) {
    console.error('Error getting featured testimonials:', error);
    return { success: false, error: error.message };
  }
};

// User-specific data fetching functions
export const getUserServices = async (userId) => {
  try {
    const servicesRef = collection(db, COLLECTIONS.SERVICES);
    const q = query(servicesRef, where('sellerId', '==', userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const services = [];
    querySnapshot.forEach((doc) => {
      services.push({ id: doc.id, ...doc.data() });
    });
    return services;
  } catch (error) {
    console.error('Error getting user services:', error);
    return [];
  }
};

export const getUserDigitalProducts = async (userId) => {
  try {
    const productsRef = collection(db, COLLECTIONS.DIGITAL_PRODUCTS);
    const q = query(productsRef, where('sellerId', '==', userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error getting user digital products:', error);
    return [];
  }
};

export const getUserTransactions = async (userId) => {
  try {
    const transactionsRef = collection(db, 'transactions');
    const q = query(transactionsRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const transactions = [];
    querySnapshot.forEach((doc) => {
      transactions.push({ id: doc.id, ...doc.data() });
    });
    return transactions;
  } catch (error) {
    console.error('Error getting user transactions:', error);
    return [];
  }
};

// Get user referrals
export const getUserReferrals = async (userId) => {
  try {
    const referralsRef = collection(db, COLLECTIONS.REFERRALS);
    const q = query(referralsRef, where('referrerId', '==', userId));
    const querySnapshot = await getDocs(q);
    
    const referrals = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return referrals;
  } catch (error) {
    console.error('Error getting user referrals:', error);
    return [];
  }
};

// Referral Management Functions
export const getUserByReferralCode = async (referralCode) => {
  try {
    const usersRef = collection(db, COLLECTIONS.USERS);
    const q = query(usersRef, where('referralCode', '==', referralCode), limit(1));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const userDoc = querySnapshot.docs[0];
      return { success: true, data: { id: userDoc.id, ...userDoc.data() } };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    console.error('Error getting user by referral code:', error);
    return { success: false, error: error.message };
  }
};

export const createReferral = async (referralData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.REFERRALS), {
      ...referralData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating referral:', error);
    return { success: false, error: error.message };
  }
};

// Commission Management Functions
export const processCommission = async (orderId, referrerUid, commissionAmount) => {
  try {
    const batch = writeBatch(db);
    
    // Update referrer's wallet balance and commission earned
    const referrerRef = doc(db, COLLECTIONS.USERS, referrerUid);
    batch.update(referrerRef, {
      walletBalance: increment(commissionAmount),
      commissionEarned: increment(commissionAmount),
      updatedAt: serverTimestamp()
    });
    
    // Create commission record
    const commissionRef = doc(collection(db, COLLECTIONS.COMMISSIONS));
    batch.set(commissionRef, {
      id: commissionRef.id,
      orderId,
      referrerUid,
      amount: commissionAmount,
      status: 'paid',
      createdAt: serverTimestamp()
    });
    
    await batch.commit();
    return { success: true, id: commissionRef.id };
  } catch (error) {
    console.error('Error processing commission:', error);
    return { success: false, error: error.message };
  }
};

export const getUserCommissions = async (userId) => {
  try {
    const commissionsRef = collection(db, COLLECTIONS.COMMISSIONS);
    const q = query(commissionsRef, where('referrerUid', '==', userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const commissions = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: commissions };
  } catch (error) {
    console.error('Error getting user commissions:', error);
    return { success: false, error: error.message };
  }
};

// Analytics and Leaderboard
export const getTopEarners = async (limitCount = 10) => {
  try {
    const usersRef = collection(db, COLLECTIONS.USERS);
    const q = query(
      usersRef, 
      orderBy('commissionEarned', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    
    const topEarners = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, data: topEarners };
  } catch (error) {
    console.error('Error getting top earners:', error);
    return { success: false, error: error.message };
  }
};

export const getUserStats = async (uid) => {
  try {
    const [userResult, referrals, ordersResult] = await Promise.all([
      getUser(uid),
      getUserReferrals(uid),
      getUserOrders(uid)
    ]);
    
    if (!userResult.success) {
      return { success: false, error: 'User not found' };
    }
    
    const orders = ordersResult.success ? ordersResult.data : [];
    const totalReferrals = referrals.length;
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
    
    return {
      success: true,
      data: {
        user: userResult.data,
        totalReferrals,
        totalOrders,
        totalSpent,
        referrals: referrals.slice(0, 5), // Latest 5 referrals
        recentOrders: orders.slice(0, 5) // Latest 5 orders
      }
    };
  } catch (error) {
    console.error('Error getting user stats:', error);
    return { success: false, error: error.message };
  }
};

// Payment Management
export const createPayment = async (paymentData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.PAYMENTS), {
      ...paymentData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating payment:', error);
    return { success: false, error: error.message };
  }
};

export const updatePaymentStatus = async (paymentId, status, updates = {}) => {
  try {
    const paymentRef = doc(db, COLLECTIONS.PAYMENTS, paymentId);
    await updateDoc(paymentRef, {
      status,
      ...updates,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating payment status:', error);
    return { success: false, error: error.message };
  }
};

// Affiliate Requests Collection Functions
export const createAffiliateRequest = async (requestData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.AFFILIATE_REQUESTS), {
      ...requestData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating affiliate request:', error);
    return { success: false, error: error.message };
  }
};

export const getAffiliateRequests = async (filters = {}) => {
  try {
    let q = collection(db, COLLECTIONS.AFFILIATE_REQUESTS);
    
    if (filters.status) {
      q = query(q, where('status', '==', filters.status));
    }
    
    if (filters.userId) {
      q = query(q, where('userId', '==', filters.userId));
    }
    
    q = query(q, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    const requests = [];
    querySnapshot.forEach((doc) => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: requests };
  } catch (error) {
    console.error('Error getting affiliate requests:', error);
    return { success: false, error: error.message };
  }
};

export const updateAffiliateRequestStatus = async (requestId, status, adminNotes = '') => {
  try {
    const requestRef = doc(db, COLLECTIONS.AFFILIATE_REQUESTS, requestId);
    await updateDoc(requestRef, {
      status,
      adminNotes,
      reviewedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating affiliate request status:', error);
    return { success: false, error: error.message };
  }
};

// Wallet Withdrawals Collection Functions
export const createWithdrawalRequest = async (withdrawalData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.WALLET_WITHDRAWALS), {
      ...withdrawalData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating withdrawal request:', error);
    return { success: false, error: error.message };
  }
};

export const getWithdrawalRequests = async (filters = {}) => {
  try {
    let q = collection(db, COLLECTIONS.WALLET_WITHDRAWALS);
    
    if (filters.status) {
      q = query(q, where('status', '==', filters.status));
    }
    
    if (filters.userId) {
      q = query(q, where('userId', '==', filters.userId));
    }
    
    q = query(q, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    const withdrawals = [];
    querySnapshot.forEach((doc) => {
      withdrawals.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: withdrawals };
  } catch (error) {
    console.error('Error getting withdrawal requests:', error);
    return { success: false, error: error.message };
  }
};

export const updateWithdrawalStatus = async (withdrawalId, status, adminNotes = '') => {
  try {
    const withdrawalRef = doc(db, COLLECTIONS.WALLET_WITHDRAWALS, withdrawalId);
    await updateDoc(withdrawalRef, {
      status,
      adminNotes,
      processedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating withdrawal status:', error);
    return { success: false, error: error.message };
  }
};

// Enhanced User Functions for Affiliate Status
export const updateUserAffiliateStatus = async (userId, isAffiliate, affiliateData = {}) => {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const updateData = {
      isAffiliate,
      affiliateUpdatedAt: serverTimestamp(),
      ...affiliateData
    };
    
    await updateDoc(userRef, updateData);
    return { success: true };
  } catch (error) {
    console.error('Error updating user affiliate status:', error);
    return { success: false, error: error.message };
  }
};

// Check affiliate status function
export const checkAffiliateStatus = async (userId) => {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      const userData = userDoc.data();
      return { 
        success: true, 
        data: {
          isAffiliate: userData.isAffiliate || false,
          affiliateStatus: userData.affiliateStatus || 'inactive',
          referralCode: userData.referralCode || null,
          commissionRate: userData.commissionRate || 0
        }
      };
    } else {
      return { success: false, error: 'User not found' };
    }
  } catch (error) {
    console.error('Error checking affiliate status:', error);
    return { success: false, error: error.message };
  }
};

export const getAffiliateStats = async (userId) => {
  try {
    // Get user's affiliate data
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userDoc = await getDoc(userRef);
    
    if (!userDoc.exists()) {
      return { success: false, error: 'User not found' };
    }

    const userData = userDoc.data();
    
    // Get referral orders for commission calculation
    const referralOrdersResult = await getReferralOrders(userId);
    const referralOrders = referralOrdersResult.success ? referralOrdersResult.data : [];
    
    // Calculate stats
    const totalReferrals = userData.totalReferrals || 0;
    const totalCommissions = referralOrders.reduce((sum, order) => sum + (order.commissionAmount || 0), 0);
    const pendingCommissions = referralOrders
      .filter(order => order.commissionStatus === 'pending')
      .reduce((sum, order) => sum + (order.commissionAmount || 0), 0);
    const paidCommissions = referralOrders
      .filter(order => order.commissionStatus === 'paid')
      .reduce((sum, order) => sum + (order.commissionAmount || 0), 0);

    return {
      success: true,
      data: {
        totalReferrals,
        totalCommissions,
        pendingCommissions,
        paidCommissions,
        commissionRate: userData.commissionRate || 0,
        referralCode: userData.referralCode || null,
        isActive: userData.isAffiliate || false
      }
    };
  } catch (error) {
    console.error('Error getting affiliate stats:', error);
    return { success: false, error: error.message };
  }
};

export const getAffiliateServices = async () => {
  try {
    const servicesRef = collection(db, COLLECTIONS.SERVICES);
    const q = query(servicesRef, where('affiliateEnabled', '==', true), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const services = [];
    querySnapshot.forEach((doc) => {
      services.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: services };
  } catch (error) {
    console.error('Error getting affiliate services:', error);
    return { success: false, error: error.message };
  }
};

export const joinAffiliateProgram = async (userId, applicationData) => {
  try {
    // Create affiliate request
    const requestRef = await addDoc(collection(db, COLLECTIONS.AFFILIATE_REQUESTS), {
      userId,
      ...applicationData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    return { success: true, data: { requestId: requestRef.id } };
  } catch (error) {
    console.error('Error joining affiliate program:', error);
    return { success: false, error: error.message };
  }
};

// Enhanced Order Functions with comprehensive data structure
export const createOrderWithDetails = async (orderData) => {
  try {
    const orderRef = await addDoc(collection(db, COLLECTIONS.ORDERS), {
      ...orderData,
      orderId: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      status: 'pending',
      paymentStatus: 'pending',
      progress: 0,
      expectedDeliveryDate: null,
      actualDeliveryDate: null,
      isReferralOrder: orderData.referralCode ? true : false,
      referralCode: orderData.referralCode || null,
      referrerId: orderData.referrerId || null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: orderRef.id };
  } catch (error) {
    console.error('Error creating enhanced order:', error);
    return { success: false, error: error.message };
  }
};

export const updateOrderProgress = async (orderId, progressData) => {
  try {
    const orderRef = doc(db, COLLECTIONS.ORDERS, orderId);
    await updateDoc(orderRef, {
      ...progressData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating order progress:', error);
    return { success: false, error: error.message };
  }
};

export const getReferralOrders = async (userId) => {
  try {
    const ordersRef = collection(db, COLLECTIONS.ORDERS);
    const q = query(
      ordersRef, 
      where('referrerId', '==', userId), 
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: orders };
  } catch (error) {
    console.error('Error getting referral orders:', error);
    return { success: false, error: error.message };
  }
};

export const getOrdersByStatus = async (userId, status) => {
  try {
    const ordersRef = collection(db, COLLECTIONS.ORDERS);
    const q = query(
      ordersRef, 
      where('userId', '==', userId),
      where('status', '==', status),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: orders };
  } catch (error) {
    console.error('Error getting orders by status:', error);
    return { success: false, error: error.message };
  }
};

// Order Messaging (Realtime Chat)
export const listenOrderMessages = (orderId, callback) => {
  try {
    const messagesRef = collection(db, COLLECTIONS.ORDERS, orderId, 'messages');
    const q = query(messagesRef, orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messages = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      callback(messages);
    });
    return { success: true, unsubscribe };
  } catch (error) {
    console.error('Error listening to order messages:', error);
    return { success: false, error: error.message };
  }
};

export const sendOrderMessage = async (orderId, message) => {
  try {
    const messagesRef = collection(db, COLLECTIONS.ORDERS, orderId, 'messages');
    const docRef = await addDoc(messagesRef, {
      ...message,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error sending order message:', error);
    return { success: false, error: error.message };
  }
};