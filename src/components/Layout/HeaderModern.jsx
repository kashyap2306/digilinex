import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (rafIdRef.current) return;
      rafIdRef.current = requestAnimationFrame(() => {
        const scrolled = window.scrollY > 12;
        setIsScrolled(prev => (prev !== scrolled ? scrolled : prev));
        rafIdRef.current = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleClickOutside = (e) => {
      const target = e.target;
      if (
        menuRef.current && !menuRef.current.contains(target) &&
        menuButtonRef.current && !menuButtonRef.current.contains(target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Exchanges', href: '/exchange' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Tutorials', href: '/tutorials' },
    { name: 'Docs', href: '/docs' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'Apply', href: '/apply' }
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-gradient-to-r from-indigo-700/90 via-purple-700/90 to-cyan-700/90 backdrop-blur-xl shadow-md border-b border-white/10'
            : 'bg-gradient-to-r from-indigo-600/80 via-purple-600/80 to-cyan-600/80 backdrop-blur-sm border-b border-white/10'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div className="flex items-center" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Link to="/" className="flex items-center space-x-2 group">
                <motion.div
                  className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-white font-bold text-lg tracking-wider">DL</span>
                </motion.div>
                <span className="text-xl font-semibold text-white tracking-tight group-hover:opacity-90 transition-opacity">
                  DigiLinex
                </span>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map((item, index) => (
                <motion.div key={item.name} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                  <Link to={item.href} className="relative text-white/85 hover:text-white transition-colors duration-300 font-medium group py-2">
                    {item.name}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-white/70 group-hover:w-full transition-all duration-300 ease-out"></span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Desktop User Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <motion.div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20" whileHover={{ scale: 1.02 }}>
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center shadow-md">
                      <span className="text-white font-medium text-sm">{user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}</span>
                    </div>
                    <span className="text-white/85 text-sm font-medium">{user.displayName || user.email}</span>
                  </motion.div>
                  <motion.button
                    onClick={handleLogout}
                    className="bg-red-600/90 hover:bg-red-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Logout
                  </motion.button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/login" className="px-5 py-2 rounded-full text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/50">
                      Login
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link to="/signup" className="px-6 py-2 rounded-full text-sm font-medium text-white border border-white hover:border-white/70 transition-all duration-300 shadow-lg hover:shadow-white/50">
                      Sign Up
                    </Link>
                  </motion.div>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                ref={menuButtonRef}
                onClick={toggleMobileMenu}
                className="text-white p-2 rounded-lg hover:bg-white/10 transition-all duration-200"
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle menu"
              >
                <div className="w-6 h-6 flex flex-col justify-center items-center">
                  <span className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                  <span className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out mt-1 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                  <span className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out mt-1 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-50 bg-gradient-to-r from-indigo-700/95 via-purple-700/95 to-cyan-700/95 backdrop-blur-xl border-b border-white/10 shadow-lg md:hidden"
            ref={menuRef}
          >
            <div
              className="max-w-7xl mx-auto px-4 py-4 max-h-[100vh] overflow-y-auto"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              <nav className="space-y-4">
                {navItems.map((item, index) => (
                  <motion.div key={item.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                    <Link to={item.href} onClick={() => setIsMobileMenuOpen(false)} className="block text-white/90 hover:text-white transition-colors duration-300 font-medium py-2 px-4 rounded-lg hover:bg-white/10">
                      {item.name}
                    </Link>
                  </motion.div>
                ))}

                <div className="pt-4 border-t border-white/10">
                  {user ? (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 px-4 py-2">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium">{user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}</span>
                        </div>
                        <span className="text-white/90 font-medium">{user.displayName || user.email}</span>
                      </div>
                      <motion.button onClick={handleLogout} className="w-full bg-red-600/90 hover:bg-red-600 text-white px-4 py-3 rounded-lg font-medium transition-all duration-300" whileTap={{ scale: 0.98 }}>
                        Logout
                      </motion.button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block text-white/90 hover:text-white transition-colors duration-300 font-medium py-2 px-4">
                        Login
                      </Link>
                      <motion.div whileTap={{ scale: 0.98 }}>
                        <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)} className="block bg-white/10 hover:bg-white/15 text-white px-4 py-3 rounded-lg font-medium transition-all duration-300 text-center">
                          Sign Up
                        </Link>
                      </motion.div>
                    </div>
                  )}
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay to close mobile menu when clicking outside */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className="h-16"></div>
    </>
  );
};

export default Header;