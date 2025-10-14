import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';

// Styles
import './styles/theme.css';
import './styles/crypto-theme.css';
import './styles/mobile-responsive.css';

// Layout Components
import Header from './components/Layout/HeaderModern';
import Footer from './components/Layout/Footer';
import PageTransition from './components/PageTransition';

// Page Components
import Home from './pages/Home';
import Exchange from './pages/Exchange';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import RewardsBadges from './pages/RewardsBadges';
import Commission from './pages/Commission';

import Orders from './pages/Orders';
import Transactions from './pages/Transactions';
import AffiliateProgram from './pages/AffiliateProgram';
import Wallet from './pages/Wallet';
import Referrals from './pages/Referrals';
import UserProfile from './pages/UserProfile';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Support from './pages/Support';
import SupportTickets from './pages/SupportTickets';
import MoreDigitalProducts from './pages/MoreDigitalProducts';
import ServicesListing from './pages/ServicesListing';
import DigitalProducts from './pages/DigitalProducts';
import Apply from './pages/Apply';

// Auth Components
import Login from './pages/Login';
import PhoneLogin from './pages/PhoneLogin';
import Signup from './pages/Signup';
import ForgotPassword from './components/Auth/ForgotPassword';

// Admin Components
import ManageUsers from './components/Admin/ManageUsers';
import ManageServices from './components/Admin/ManageServices';
import ManageOrders from './components/Admin/ManageOrders';
import ManageTickets from './components/Admin/ManageTickets';
import ManageAffiliateRequests from './components/Admin/ManageAffiliateRequests';
import ManageWithdrawals from './components/Admin/ManageWithdrawals';
import AffiliateRequestsAdmin from './components/Admin/AffiliateRequestsAdmin';
import WithdrawalRequestsAdmin from './components/Admin/WithdrawalRequestsAdmin';
import WalletManagementAdmin from './components/Admin/WalletManagementAdmin';
import DataSeeder from './components/Admin/DataSeeder';

// Common Components
import { useAuth } from './contexts/AuthContext';

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { currentUser, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner w-8 h-8"></div>
      </div>
    );
  }
  
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && currentUser.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// Admin Route Component
const AdminRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner w-8 h-8"></div>
      </div>
    );
  }
  
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  if (currentUser.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};



// Layout wrapper component to conditionally show header/footer
const LayoutWrapper = ({ children }) => {
  const location = useLocation();
  const hideHeaderFooter = [
    '/login', 
    '/signup', 
    '/dashboard', 
    '/users',
    '/rewards',
    '/commission',
    '/levels',
    '/orders', 
    '/dashboard/orders',
    '/wallet', 
    '/referrals', 
    '/user-profile',
    '/profile',
    '/settings',
    '/setting',
    '/support',
    '/support-tickets',
    '/transactions',
    '/affiliate-program',
    '/admin/users',
    '/admin/services', 
    '/admin/orders',
    '/admin/tickets',
    '/admin/affiliate-requests',
    '/admin/withdrawals',
    '/admin/wallet-management',
    '/admin/seed'
  ].includes(location.pathname);

  if (hideHeaderFooter) {
    return children;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0f29] via-[#141b4b] to-[#1f2c73] flex flex-col">
      <Header />
      <main className="flex-1 flex">
        <div className="flex-1">
          <PageTransition>
            {children}
          </PageTransition>
        </div>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <UserProvider>
            <AppProvider>
              <LayoutWrapper>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/services" element={<ServicesListing />} />
                  <Route path="/services-listing" element={<ServicesListing />} />
                  <Route path="/digital-products" element={<DigitalProducts />} />
                  <Route path="/apply" element={<Apply />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/exchange" element={<Exchange />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/login/phone" element={<PhoneLogin />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  
                  {/* Protected Routes */}
                  <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                  <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
                  <Route path="/rewards" element={<ProtectedRoute><RewardsBadges /></ProtectedRoute>} />
                  <Route path="/commission" element={<ProtectedRoute><Commission /></ProtectedRoute>} />

                  <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                  <Route path="/dashboard/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                  <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
                  <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
                  <Route path="/referrals" element={<ProtectedRoute><Referrals /></ProtectedRoute>} />
                  <Route path="/user-profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                  <Route path="/setting" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                  <Route path="/support" element={<ProtectedRoute><Support /></ProtectedRoute>} />
                  <Route path="/support-tickets" element={<ProtectedRoute><SupportTickets /></ProtectedRoute>} />
                  <Route path="/affiliate-program" element={<ProtectedRoute><AffiliateProgram /></ProtectedRoute>} />
                  <Route path="/more-digital-products" element={<ProtectedRoute><MoreDigitalProducts /></ProtectedRoute>} />
                  
                  {/* Admin Routes */}
                  <Route path="/admin/users" element={<AdminRoute><ManageUsers /></AdminRoute>} />
                  <Route path="/admin/services" element={<AdminRoute><ManageServices /></AdminRoute>} />
                  <Route path="/admin/orders" element={<AdminRoute><ManageOrders /></AdminRoute>} />
                  <Route path="/admin/tickets" element={<AdminRoute><ManageTickets /></AdminRoute>} />
                  <Route path="/admin/affiliate-requests" element={<AdminRoute><AffiliateRequestsAdmin /></AdminRoute>} />
                  <Route path="/admin/withdrawals" element={<AdminRoute><WithdrawalRequestsAdmin /></AdminRoute>} />
                  <Route path="/admin/wallet-management" element={<AdminRoute><WalletManagementAdmin /></AdminRoute>} />
                  <Route path="/admin/seed" element={<AdminRoute><DataSeeder /></AdminRoute>} />
                  
                  {/* Catch all route */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </LayoutWrapper>
            </AppProvider>
          </UserProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
