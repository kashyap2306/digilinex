import { useState, useEffect, useCallback, useRef } from 'react';

// Hook for debouncing values
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Hook for debouncing functions
export const useDebounceCallback = (callback, delay, dependencies = []) => {
  const timeoutRef = useRef(null);

  const debouncedCallback = useCallback((...args) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  }, [callback, delay, ...dependencies]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Cancel function to manually cancel the debounced call
  const cancel = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Flush function to immediately execute the debounced call
  const flush = useCallback((...args) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    callback(...args);
  }, [callback]);

  return { debouncedCallback, cancel, flush };
};

// Hook for debounced search functionality
export const useDebounceSearch = (searchFunction, delay = 300) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const debouncedSearchTerm = useDebounce(searchTerm, delay);

  useEffect(() => {
    if (debouncedSearchTerm) {
      performSearch(debouncedSearchTerm);
    } else {
      setResults([]);
      setError(null);
    }
  }, [debouncedSearchTerm]);

  const performSearch = async (term) => {
    try {
      setLoading(true);
      setError(null);
      const searchResults = await searchFunction(term);
      setResults(searchResults);
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setResults([]);
    setError(null);
  };

  return {
    searchTerm,
    setSearchTerm,
    results,
    loading,
    error,
    clearSearch
  };
};

// Hook for debounced form validation
export const useDebounceValidation = (validationFunction, delay = 500) => {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [validating, setValidating] = useState({});
  
  const debouncedValues = useDebounce(values, delay);

  useEffect(() => {
    validateFields(debouncedValues);
  }, [debouncedValues]);

  const validateFields = async (fieldsToValidate) => {
    const validationPromises = Object.entries(fieldsToValidate).map(async ([field, value]) => {
      if (validating[field]) return; // Skip if already validating
      
      try {
        setValidating(prev => ({ ...prev, [field]: true }));
        const error = await validationFunction(field, value, fieldsToValidate);
        setErrors(prev => ({ ...prev, [field]: error }));
      } catch (err) {
        setErrors(prev => ({ ...prev, [field]: err.message }));
      } finally {
        setValidating(prev => ({ ...prev, [field]: false }));
      }
    });

    await Promise.all(validationPromises);
  };

  const updateValue = (field, value) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const updateValues = (newValues) => {
    setValues(prev => ({ ...prev, ...newValues }));
  };

  const clearErrors = () => {
    setErrors({});
  };

  const clearField = (field) => {
    setValues(prev => {
      const newValues = { ...prev };
      delete newValues[field];
      return newValues;
    });
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

  return {
    values,
    errors,
    validating,
    updateValue,
    updateValues,
    clearErrors,
    clearField
  };
};

// Hook for debounced auto-save functionality
export const useDebounceAutoSave = (saveFunction, delay = 2000) => {
  const [data, setData] = useState({});
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [error, setError] = useState(null);
  
  const debouncedData = useDebounce(data, delay);

  useEffect(() => {
    if (Object.keys(debouncedData).length > 0) {
      performSave(debouncedData);
    }
  }, [debouncedData]);

  const performSave = async (dataToSave) => {
    try {
      setSaving(true);
      setError(null);
      await saveFunction(dataToSave);
      setLastSaved(new Date());
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const updateData = (newData) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const manualSave = async () => {
    if (Object.keys(data).length > 0) {
      await performSave(data);
    }
  };

  const clearData = () => {
    setData({});
    setError(null);
  };

  return {
    data,
    updateData,
    saving,
    lastSaved,
    error,
    manualSave,
    clearData
  };
};

// Hook for debounced resize handling
export const useDebounceResize = (callback, delay = 250) => {
  const { debouncedCallback } = useDebounceCallback(callback, delay);

  useEffect(() => {
    window.addEventListener('resize', debouncedCallback);
    
    return () => {
      window.removeEventListener('resize', debouncedCallback);
    };
  }, [debouncedCallback]);
};

// Hook for debounced scroll handling
export const useDebounceScroll = (callback, delay = 100) => {
  const { debouncedCallback } = useDebounceCallback(callback, delay);

  useEffect(() => {
    window.addEventListener('scroll', debouncedCallback);
    
    return () => {
      window.removeEventListener('scroll', debouncedCallback);
    };
  }, [debouncedCallback]);
};

export default useDebounce;