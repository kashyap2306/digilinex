import { useState, useEffect, useCallback } from 'react';
import { auth, db } from '../firebase/config';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  addDoc,
  collection, 
  query, 
  where, 
  getDocs,
  onSnapshot,
  orderBy,
  limit
} from 'firebase/firestore';

// =============================================================================
// AUTHENTICATION HOOK
// =============================================================================

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signUp = useCallback(async (email, password) => {
    try {
      setError(null);
      setLoading(true);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      return { success: true, user: result.user };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = useCallback(async (email, password) => {
    try {
      setError(null);
      setLoading(true);
      const result = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: result.user };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    try {
      setError(null);
      await signOut(auth);
      return { success: true };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    }
  }, []);

  return {
    user,
    loading,
    error,
    signUp,
    signIn,
    signOut: signOutUser
  };
};

// =============================================================================
// USER PROFILE HOOK
// =============================================================================

export const useUserProfile = (uid) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!uid) {
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true);
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          setProfile(userSnap.data());
        } else {
          setError('User profile not found');
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
        setError(error.message);
      }
      setLoading(false);
    };

    fetchProfile();

    // Set up real-time listener
    const userRef = doc(db, 'users', uid);
    const unsubscribe = onSnapshot(userRef, (doc) => {
      if (doc.exists()) {
        setProfile(doc.data());
      }
    }, (error) => {
      console.error('Error in profile listener:', error);
      setError(error.message);
    });

    return () => unsubscribe();
  }, [uid]);

  const updateProfile = useCallback(async (profileData) => {
    if (!uid) return { success: false, error: 'No user ID' };
    
    try {
      setLoading(true);
      const userRef = doc(db, 'users', uid);
      await setDoc(userRef, profileData, { merge: true });
      return { success: true };
    } catch (error) {
      console.error('Error updating profile:', error);
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, [uid]);

  return {
    profile,
    loading,
    error,
    updateProfile
  };
};

// =============================================================================
// WALLET HOOK
// =============================================================================

export const useWallet = (uid) => {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!uid) {
      setLoading(false);
      return;
    }

    const fetchWalletData = async () => {
      try {
        setLoading(true);
        
        // Fetch user wallet data
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          const userData = userSnap.data();
          setWallet({
            balance: userData.walletBalance || 0,
            totalEarnings: userData.totalEarnings || 0,
            totalSpent: userData.totalSpent || 0
          });
        }

        // Fetch transactions
        const transactionsRef = collection(db, 'transactions');
        const q = query(
          transactionsRef, 
          where('userId', '==', uid),
          orderBy('createdAt', 'desc'),
          limit(50)
        );
        const querySnapshot = await getDocs(q);
        const transactionsList = [];
        querySnapshot.forEach((doc) => {
          transactionsList.push({ id: doc.id, ...doc.data() });
        });
        setTransactions(transactionsList);
        
      } catch (error) {
        console.error('Error fetching wallet data:', error);
        setError(error.message);
      }
      setLoading(false);
    };

    fetchWalletData();
  }, [uid]);

  return {
    wallet,
    transactions,
    loading,
    error
  };
};

// =============================================================================
// SERVICES HOOK
// =============================================================================

export const useServices = (filters = {}) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const servicesRef = collection(db, 'services');
        let q = query(servicesRef);
        
        if (filters.category) {
          q = query(q, where('category', '==', filters.category));
        }
        
        const querySnapshot = await getDocs(q);
        const servicesList = [];
        querySnapshot.forEach((doc) => {
          servicesList.push({ id: doc.id, ...doc.data() });
        });
        setServices(servicesList);
        
      } catch (error) {
        console.error('Error fetching services:', error);
        setError(error.message);
      }
      setLoading(false);
    };

    fetchServices();
  }, [filters]);

  return {
    services,
    loading,
    error
  };
};

// =============================================================================
// DIGITAL PRODUCTS HOOK
// =============================================================================

export const useDigitalProducts = (filters = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const productsRef = collection(db, 'digitalProducts');
        let q = query(productsRef);
        
        if (filters.category) {
          q = query(q, where('category', '==', filters.category));
        }
        
        const querySnapshot = await getDocs(q);
        const productsList = [];
        querySnapshot.forEach((doc) => {
          productsList.push({ id: doc.id, ...doc.data() });
        });
        setProducts(productsList);
        
      } catch (error) {
        console.error('Error fetching digital products:', error);
        setError(error.message);
      }
      setLoading(false);
    };

    fetchProducts();
  }, [filters]);

  return {
    products,
    loading,
    error
  };
};

// =============================================================================
// ORDERS HOOK
// =============================================================================

export const useOrders = (uid, filters = {}) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!uid) {
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const ordersRef = collection(db, 'orders');
        const q = query(
          ordersRef, 
          where('userId', '==', uid),
          orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        const ordersList = [];
        querySnapshot.forEach((doc) => {
          ordersList.push({ id: doc.id, ...doc.data() });
        });
        setOrders(ordersList);
        
      } catch (error) {
        console.error('Error fetching orders:', error);
        setError(error.message);
      }
      setLoading(false);
    };

    fetchOrders();

    // Set up real-time listener
    const ordersRef = collection(db, 'orders');
    const q = query(
      ordersRef, 
      where('userId', '==', uid),
      orderBy('createdAt', 'desc')
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(ordersData);
    }, (error) => {
      console.error('Error in orders listener:', error);
      setError(error.message);
    });

    return () => unsubscribe();
  }, [uid, filters]);

  const createOrder = useCallback(async (orderData) => {
    if (!uid) return { success: false, error: 'No user ID' };
    
    try {
      setLoading(true);
      const ordersRef = collection(db, 'orders');
      await addDoc(ordersRef, { ...orderData, uid });
      return { success: true };
    } catch (error) {
      console.error('Error creating order:', error);
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, [uid]);

  return {
    orders,
    loading,
    error,
    createOrder
  };
};

// =============================================================================
// SUPPORT TICKETS HOOK
// =============================================================================

export const useSupportTickets = (uid) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!uid) {
      setLoading(false);
      return;
    }

    const fetchTickets = async () => {
      try {
        setLoading(true);
        const ticketsRef = collection(db, 'supportTickets');
        const q = query(
          ticketsRef, 
          where('userId', '==', uid),
          orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        const ticketsList = [];
        querySnapshot.forEach((doc) => {
          ticketsList.push({ id: doc.id, ...doc.data() });
        });
        setTickets(ticketsList);
        
      } catch (error) {
        console.error('Error fetching support tickets:', error);
        setError(error.message);
      }
      setLoading(false);
    };

    fetchTickets();

    // Set up real-time listener
    const ticketsRef = collection(db, 'supportTickets');
    const q = query(
      ticketsRef, 
      where('userId', '==', uid),
      orderBy('createdAt', 'desc')
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ticketsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTickets(ticketsData);
    }, (error) => {
      console.error('Error in tickets listener:', error);
      setError(error.message);
    });

    return () => unsubscribe();
  }, [uid]);

  const createTicket = useCallback(async (ticketData) => {
    if (!uid) return { success: false, error: 'No user ID' };
    
    try {
      setLoading(true);
      const ticketsRef = collection(db, 'supportTickets');
      await addDoc(ticketsRef, { ...ticketData, uid });
      return { success: true };
    } catch (error) {
      console.error('Error creating ticket:', error);
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, [uid]);

  const addReply = useCallback(async (ticketId, replyData) => {
    if (!uid) return { success: false, error: 'No user ID' };
    
    try {
      setLoading(true);
      const ticketRef = doc(db, 'supportTickets', ticketId);
      await setDoc(ticketRef, { ...replyData, uid }, { merge: true });
      return { success: true };
    } catch (error) {
      console.error('Error adding reply:', error);
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }, [uid]);

  return {
    tickets,
    loading,
    error,
    createTicket,
    addReply
  };
};

// =============================================================================
// MAIN FIREBASE HOOK
// =============================================================================

export const useFirebase = () => {
  return {
    auth: useAuth(),
    // Add other services as needed
  };
};