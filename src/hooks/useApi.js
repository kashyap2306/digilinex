import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';

// Mock API base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.digilinex.com';

// Mock data for development
const mockData = {
  services: [
    {
      id: 1,
      name: 'Social Media Management',
      category: 'Marketing',
      price: 299.99,
      description: 'Complete social media management for your business',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=300&h=200&fit=crop',
      rating: 4.8,
      reviews: 156,
      deliveryTime: '3-5 days',
      features: ['Content Creation', 'Posting Schedule', 'Analytics', 'Community Management']
    },
    {
      id: 2,
      name: 'Logo Design',
      category: 'Design',
      price: 99.99,
      description: 'Professional logo design for your brand',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
      rating: 4.9,
      reviews: 89,
      deliveryTime: '2-3 days',
      features: ['Multiple Concepts', 'Unlimited Revisions', 'Vector Files', 'Brand Guidelines']
    },
    {
      id: 3,
      name: 'SEO Optimization',
      category: 'Marketing',
      price: 199.99,
      description: 'Boost your website ranking with professional SEO',
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=300&h=200&fit=crop',
      rating: 4.7,
      reviews: 234,
      deliveryTime: '1-2 weeks',
      features: ['Keyword Research', 'On-page SEO', 'Technical SEO', 'Monthly Reports']
    }
  ],
  products: [
    {
      id: 1,
      name: 'Digital Marketing Masterclass',
      category: 'Course',
      price: 149.99,
      description: 'Complete digital marketing course with practical examples',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop',
      rating: 4.8,
      reviews: 1205,
      type: 'video',
      duration: '12 hours',
      lessons: 45
    },
    {
      id: 2,
      name: 'Business Plan Template',
      category: 'Template',
      price: 29.99,
      description: 'Professional business plan template with examples',
      image: 'https://via.placeholder.com/300x200',
      rating: 4.6,
      reviews: 567,
      type: 'document',
      pages: 25,
      format: 'PDF, DOCX'
    }
  ],
  orders: [
    {
      id: 'ORD-001',
      serviceName: 'Social Media Management',
      amount: 299.99,
      status: 'completed',
      date: '2024-01-20',
      customer: 'John Doe'
    }
  ],
  users: [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'user',
      status: 'active',
      joinDate: '2024-01-15'
    }
  ]
};

export const useApi = () => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();

  // Generic API call function
  const apiCall = useCallback(async (endpoint, options = {}) => {
    const {
      method = 'GET',
      data = null,
      headers = {},
      useAuth = true
    } = options;

    try {
      const config = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      };

      // Add auth token if required and user is logged in
      if (useAuth && currentUser) {
        config.headers.Authorization = `Bearer ${currentUser.accessToken || 'mock-token'}`;
      }

      // Add body for POST/PUT requests
      if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
        config.body = JSON.stringify(data);
      }

      // In development, return mock data
      if (process.env.NODE_ENV === 'development') {
        return simulateApiCall(endpoint, method, data);
      }

      // Production API call
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('API call failed:', error);
      throw error;
    }
  }, [currentUser]);

  // Simulate API calls for development
  const simulateApiCall = (endpoint, method, data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          // Simulate different endpoints
          if (endpoint.includes('/services')) {
            if (method === 'GET') {
              resolve({ data: mockData.services, success: true });
            } else if (method === 'POST') {
              const newService = { ...data, id: Date.now() };
              resolve({ data: newService, success: true });
            }
          } else if (endpoint.includes('/products')) {
            if (method === 'GET') {
              resolve({ data: mockData.products, success: true });
            }
          } else if (endpoint.includes('/orders')) {
            if (method === 'GET') {
              resolve({ data: mockData.orders, success: true });
            }
          } else if (endpoint.includes('/users')) {
            if (method === 'GET') {
              resolve({ data: mockData.users, success: true });
            }
          } else {
            resolve({ data: null, success: true });
          }
        } catch (error) {
          reject(error);
        }
      }, Math.random() * 1000 + 500); // Random delay 500-1500ms
    });
  };

  return { apiCall };
};

// Custom hook for fetching data with loading and error states
export const useFetch = (endpoint, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { apiCall } = useApi();
  const { addNotification } = useApp();

  const {
    immediate = true,
    onSuccess = null,
    onError = null,
    dependencies = []
  } = options;

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await apiCall(endpoint, options);
      setData(result.data);
      
      if (onSuccess) {
        onSuccess(result.data);
      }
    } catch (err) {
      setError(err.message);
      
      if (onError) {
        onError(err);
      } else {
        addNotification({
          type: 'error',
          title: 'Error',
          message: `Failed to fetch data: ${err.message}`
        });
      }
    } finally {
      setLoading(false);
    }
  }, [endpoint, apiCall, onSuccess, onError, addNotification, ...dependencies]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [fetchData, immediate]);

  const refetch = () => {
    fetchData();
  };

  return { data, loading, error, refetch };
};

// Custom hook for mutations (POST, PUT, DELETE)
export const useMutation = (endpoint, options = {}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { apiCall } = useApi();
  const { addNotification } = useApp();

  const {
    method = 'POST',
    onSuccess = null,
    onError = null,
    showSuccessNotification = true,
    showErrorNotification = true
  } = options;

  const mutate = async (data = null) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await apiCall(endpoint, { method, data, ...options });
      
      if (onSuccess) {
        onSuccess(result.data);
      }

      if (showSuccessNotification) {
        addNotification({
          type: 'success',
          title: 'Success',
          message: 'Operation completed successfully'
        });
      }

      return result.data;
    } catch (err) {
      setError(err.message);
      
      if (onError) {
        onError(err);
      }

      if (showErrorNotification) {
        addNotification({
          type: 'error',
          title: 'Error',
          message: `Operation failed: ${err.message}`
        });
      }

      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, loading, error };
};

// Specific API hooks
export const useServices = () => {
  return useFetch('/api/services');
};

export const useProducts = () => {
  return useFetch('/api/products');
};

export const useOrders = () => {
  return useFetch('/api/orders');
};

export const useUsers = () => {
  return useFetch('/api/users');
};

export const useCreateService = () => {
  return useMutation('/api/services', { method: 'POST' });
};

export const useUpdateService = (id) => {
  return useMutation(`/api/services/${id}`, { method: 'PUT' });
};

export const useDeleteService = (id) => {
  return useMutation(`/api/services/${id}`, { 
    method: 'DELETE',
    showSuccessNotification: true
  });
};

export default useApi;