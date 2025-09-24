import { useState, useEffect, useCallback } from 'react';

// Custom hook for localStorage management
export const useLocalStorage = (key, initialValue) => {
  // Get value from localStorage or use initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Set value in localStorage and state
  const setValue = useCallback((value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);
      
      // Save to localStorage
      if (valueToStore === undefined) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  // Remove value from localStorage and reset to initial value
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
};

// Hook for managing user preferences
export const useUserPreferences = () => {
  const [preferences, setPreferences, removePreferences] = useLocalStorage('userPreferences', {
    theme: 'light',
    language: 'en',
    currency: 'USD',
    notifications: {
      email: true,
      push: true,
      marketing: false
    },
    dashboard: {
      layout: 'grid',
      itemsPerPage: 10,
      showWelcome: true
    }
  });

  const updatePreference = useCallback((key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  }, [setPreferences]);

  const updateNestedPreference = useCallback((category, key, value) => {
    setPreferences(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  }, [setPreferences]);

  return {
    preferences,
    setPreferences,
    updatePreference,
    updateNestedPreference,
    removePreferences
  };
};

// Hook for managing recent searches
export const useRecentSearches = (maxItems = 10) => {
  const [searches, setSearches, removeSearches] = useLocalStorage('recentSearches', []);

  const addSearch = useCallback((searchTerm) => {
    if (!searchTerm || searchTerm.trim() === '') return;

    setSearches(prev => {
      const filtered = prev.filter(item => item !== searchTerm);
      const updated = [searchTerm, ...filtered];
      return updated.slice(0, maxItems);
    });
  }, [setSearches, maxItems]);

  const removeSearch = useCallback((searchTerm) => {
    setSearches(prev => prev.filter(item => item !== searchTerm));
  }, [setSearches]);

  const clearSearches = useCallback(() => {
    removeSearches();
  }, [removeSearches]);

  return {
    searches,
    addSearch,
    removeSearch,
    clearSearches
  };
};

// Hook for managing shopping cart persistence
export const usePersistedCart = () => {
  const [cart, setCart, removeCart] = useLocalStorage('shoppingCart', []);

  const addItem = useCallback((product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, addedAt: Date.now() }];
    });
  }, [setCart]);

  const removeItem = useCallback((productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  }, [setCart]);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setCart(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }, [setCart, removeItem]);

  const clearCart = useCallback(() => {
    removeCart();
  }, [removeCart]);

  const getTotal = useCallback(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cart]);

  const getItemCount = useCallback(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  return {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount
  };
};

// Hook for managing form data persistence
export const usePersistedForm = (formKey, initialValues = {}) => {
  const [formData, setFormData, removeFormData] = useLocalStorage(`form_${formKey}`, initialValues);

  const updateField = useCallback((fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  }, [setFormData]);

  const updateFields = useCallback((fields) => {
    setFormData(prev => ({
      ...prev,
      ...fields
    }));
  }, [setFormData]);

  const resetForm = useCallback(() => {
    setFormData(initialValues);
  }, [setFormData, initialValues]);

  const clearForm = useCallback(() => {
    removeFormData();
  }, [removeFormData]);

  return {
    formData,
    updateField,
    updateFields,
    resetForm,
    clearForm
  };
};

// Hook for managing viewed items history
export const useViewHistory = (maxItems = 50) => {
  const [history, setHistory, removeHistory] = useLocalStorage('viewHistory', []);

  const addToHistory = useCallback((item) => {
    setHistory(prev => {
      const filtered = prev.filter(historyItem => historyItem.id !== item.id);
      const updated = [{
        ...item,
        viewedAt: Date.now()
      }, ...filtered];
      return updated.slice(0, maxItems);
    });
  }, [setHistory, maxItems]);

  const removeFromHistory = useCallback((itemId) => {
    setHistory(prev => prev.filter(item => item.id !== itemId));
  }, [setHistory]);

  const clearHistory = useCallback(() => {
    removeHistory();
  }, [removeHistory]);

  const getRecentlyViewed = useCallback((count = 10) => {
    return history.slice(0, count);
  }, [history]);

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
    getRecentlyViewed
  };
};

// Hook for managing favorites/wishlist
export const usePersistedWishlist = () => {
  const [wishlist, setWishlist, removeWishlist] = useLocalStorage('wishlist', []);

  const addToWishlist = useCallback((item) => {
    setWishlist(prev => {
      if (prev.find(wishlistItem => wishlistItem.id === item.id)) {
        return prev; // Already in wishlist
      }
      return [...prev, { ...item, addedAt: Date.now() }];
    });
  }, [setWishlist]);

  const removeFromWishlist = useCallback((itemId) => {
    setWishlist(prev => prev.filter(item => item.id !== itemId));
  }, [setWishlist]);

  const isInWishlist = useCallback((itemId) => {
    return wishlist.some(item => item.id === itemId);
  }, [wishlist]);

  const clearWishlist = useCallback(() => {
    removeWishlist();
  }, [removeWishlist]);

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist
  };
};

export default useLocalStorage;