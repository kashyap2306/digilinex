import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
  // Mock user state - will be replaced with actual auth context
  const [user, setUser] = useState({
    isAuthenticated: true,
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '👤',
    level: 'Gold',
    walletBalance: 125.50
  });

  const navigationItems = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'Services', href: '/services', icon: '🛠️' },
    { name: 'Digital Products', href: '/products', icon: '📦' },
    { name: 'Leaderboard', href: '/leaderboard', icon: '🏆' },
    { name: 'Support', href: '/support', icon: '💬' }
  ];

  const userMenuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'My Orders', href: '/orders', icon: '📋' },
    { name: 'Wallet', href: '/wallet', icon: '💰' },
    { name: 'Affiliate', href: '/affiliate', icon: '🤝' },
    { name: 'Settings', href: '/profile', icon: '⚙️' },
    { name: 'Logout', href: '/logout', icon: '🚪' }
  ];

  const handleLogout = () => {
    // Logout logic will be implemented here
    setUser({ ...user, isAuthenticated: false });
    setIsUserMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <div className="text-2xl">🚀</div>
              <span className="text-xl font-bold text-gray-900">DigiLinex</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* User Menu / Auth Buttons */}
          <div className="hidden md:block">
            {user.isAuthenticated ? (
              <div className="ml-4 flex items-center md:ml-6 space-x-4">
                {/* Wallet Balance */}
                <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full">
                  <span className="text-green-600">💰</span>
                  <span className="text-sm font-semibold text-green-700">
                    ${user.walletBalance.toFixed(2)}
                  </span>
                </div>

                {/* User Level Badge */}
                <div className="flex items-center space-x-1 bg-yellow-50 px-2 py-1 rounded-full">
                  <span className="text-yellow-600">⭐</span>
                  <span className="text-xs font-semibold text-yellow-700">
                    {user.level}
                  </span>
                </div>

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 p-1"
                  >
                    <div className="text-2xl">{user.avatar}</div>
                    <div className="hidden lg:block text-left">
                      <div className="text-sm font-medium text-gray-700">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.email}</div>
                    </div>
                    <svg
                      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                        isUserMenuOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1">
                        {/* User Info */}
                        <div className="px-4 py-3 border-b border-gray-100">
                          <div className="flex items-center space-x-3">
                            <div className="text-3xl">{user.avatar}</div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{user.name}</div>
                              <div className="text-xs text-gray-500">{user.email}</div>
                              <div className="text-xs text-yellow-600 font-semibold">
                                {user.level} Member
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Menu Items */}
                        {userMenuItems.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            onClick={item.name === 'Logout' ? handleLogout : undefined}
                            className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition duration-300"
                          >
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <a
                  href="/login"
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
                >
                  Login
                </a>
                <a
                  href="/signup"
                  className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition duration-300"
                >
                  Sign Up
                </a>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-all duration-300"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                {/* Top line */}
                <span
                  className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`}
                />
                {/* Middle line */}
                <span
                  className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out mt-1 ${
                    isMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                {/* Bottom line */}
                <span
                  className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out mt-1 ${
                    isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
            {/* User Info (Mobile) */}
            {user.isAuthenticated && (
              <div className="flex items-center space-x-3 px-3 py-3 bg-gray-50 rounded-md mb-3">
                <div className="text-3xl">{user.avatar}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">{user.name}</div>
                  <div className="text-xs text-gray-500">{user.email}</div>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                      {user.level}
                    </span>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                      ${user.walletBalance.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Items */}
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center space-x-3 text-gray-600 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </a>
            ))}

            {/* User Menu Items (Mobile) */}
            {user.isAuthenticated ? (
              <div className="border-t border-gray-200 pt-3 mt-3">
                {userMenuItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={item.name === 'Logout' ? handleLogout : undefined}
                    className="flex items-center space-x-3 text-gray-600 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="border-t border-gray-200 pt-3 mt-3 space-y-1">
                <a
                  href="/login"
                  className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
                >
                  Login
                </a>
                <a
                  href="/signup"
                  className="bg-blue-600 text-white hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
                >
                  Sign Up
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Overlay for user dropdown */}
      {isUserMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;