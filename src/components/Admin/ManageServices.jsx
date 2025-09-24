import React, { useState, useEffect } from 'react';
import Card, { StatsCard } from '../Common/Card';
import Modal, { ConfirmationModal, FormModal } from '../Common/Modal';
import Button from '../Common/Button';

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedService, setSelectedService] = useState(null);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [servicesPerPage] = useState(8);

  // Mock service data
  useEffect(() => {
    const mockServices = [
      {
        id: 1,
        name: 'Social Media Management',
        category: 'Marketing',
        description: 'Complete social media management for businesses',
        price: 299.99,
        originalPrice: 399.99,
        status: 'active',
        featured: true,
        totalOrders: 156,
        revenue: 46798.44,
        rating: 4.8,
        reviews: 89,
        createdDate: '2024-01-10',
        lastUpdated: '2024-01-18',
        icon: '📱',
        tags: ['Social Media', 'Marketing', 'Business']
      },
      {
        id: 2,
        name: 'SEO Optimization',
        category: 'Marketing',
        description: 'Professional SEO services to boost your rankings',
        price: 199.99,
        originalPrice: 249.99,
        status: 'active',
        featured: false,
        totalOrders: 203,
        revenue: 40597.97,
        rating: 4.9,
        reviews: 145,
        createdDate: '2024-01-05',
        lastUpdated: '2024-01-17',
        icon: '🔍',
        tags: ['SEO', 'Marketing', 'Website']
      },
      {
        id: 3,
        name: 'Logo Design',
        category: 'Design',
        description: 'Custom logo design for your brand',
        price: 99.99,
        originalPrice: 149.99,
        status: 'active',
        featured: true,
        totalOrders: 89,
        revenue: 8899.11,
        rating: 4.7,
        reviews: 67,
        createdDate: '2023-12-20',
        lastUpdated: '2024-01-15',
        icon: '🎨',
        tags: ['Design', 'Logo', 'Branding']
      },
      {
        id: 4,
        name: 'Web Development',
        category: 'Development',
        description: 'Full-stack web development services',
        price: 599.99,
        originalPrice: 799.99,
        status: 'active',
        featured: false,
        totalOrders: 45,
        revenue: 26999.55,
        rating: 4.9,
        reviews: 32,
        createdDate: '2024-01-01',
        lastUpdated: '2024-01-16',
        icon: '💻',
        tags: ['Development', 'Website', 'Programming']
      },
      {
        id: 5,
        name: 'Content Writing',
        category: 'Writing',
        description: 'Professional content writing services',
        price: 79.99,
        originalPrice: 99.99,
        status: 'draft',
        featured: false,
        totalOrders: 234,
        revenue: 18717.66,
        rating: 4.6,
        reviews: 178,
        createdDate: '2023-12-15',
        lastUpdated: '2024-01-14',
        icon: '✍️',
        tags: ['Writing', 'Content', 'Blog']
      },
      {
        id: 6,
        name: 'Video Editing',
        category: 'Media',
        description: 'Professional video editing and production',
        price: 149.99,
        originalPrice: 199.99,
        status: 'inactive',
        featured: false,
        totalOrders: 67,
        revenue: 10049.33,
        rating: 4.5,
        reviews: 45,
        createdDate: '2023-11-30',
        lastUpdated: '2024-01-10',
        icon: '🎬',
        tags: ['Video', 'Editing', 'Media']
      }
    ];
    setServices(mockServices);
    setFilteredServices(mockServices);
  }, []);

  // Filter services based on search and filters
  useEffect(() => {
    let filtered = services.filter(service => {
      const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           service.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = filterCategory === 'all' || service.category === filterCategory;
      const matchesStatus = filterStatus === 'all' || service.status === filterStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
    
    setFilteredServices(filtered);
    setCurrentPage(1);
  }, [searchTerm, filterCategory, filterStatus, services]);

  // Calculate statistics
  const stats = {
    totalServices: services.length,
    activeServices: services.filter(s => s.status === 'active').length,
    totalRevenue: services.reduce((sum, s) => sum + s.revenue, 0),
    totalOrders: services.reduce((sum, s) => sum + s.totalOrders, 0)
  };

  // Pagination
  const indexOfLastService = currentPage * servicesPerPage;
  const indexOfFirstService = indexOfLastService - servicesPerPage;
  const currentServices = filteredServices.slice(indexOfFirstService, indexOfLastService);
  const totalPages = Math.ceil(filteredServices.length / servicesPerPage);

  const handleViewService = (service) => {
    setSelectedService(service);
    setShowServiceModal(true);
  };

  const handleEditService = (service) => {
    setSelectedService(service);
    setShowServiceModal(true);
  };

  const handleDeleteService = (service) => {
    setServiceToDelete(service);
    setShowDeleteModal(true);
  };

  const confirmDeleteService = () => {
    setServices(services.filter(s => s.id !== serviceToDelete.id));
    setShowDeleteModal(false);
    setServiceToDelete(null);
  };

  const handleStatusChange = (serviceId, newStatus) => {
    setServices(services.map(service => 
      service.id === serviceId ? { ...service, status: newStatus } : service
    ));
  };

  const handleFeaturedToggle = (serviceId) => {
    setServices(services.map(service => 
      service.id === serviceId ? { ...service, featured: !service.featured } : service
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-red-600 bg-red-100';
      case 'draft': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Marketing': return 'text-blue-600 bg-blue-100';
      case 'Design': return 'text-purple-600 bg-purple-100';
      case 'Development': return 'text-green-600 bg-green-100';
      case 'Writing': return 'text-orange-600 bg-orange-100';
      case 'Media': return 'text-pink-600 bg-pink-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={i} className="text-gray-300">★</span>);
    }
    return stars;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Services</h1>
          <p className="text-gray-600 mt-1">Create and manage your service offerings</p>
        </div>
        <Button 
          variant="primary"
          onClick={() => setShowAddModal(true)}
        >
          Add New Service
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Services"
          value={stats.totalServices}
          icon="🛍️"
          color="blue"
        />
        <StatsCard
          title="Active Services"
          value={stats.activeServices}
          icon="✅"
          color="green"
        />
        <StatsCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toFixed(2)}`}
          icon="💰"
          color="yellow"
        />
        <StatsCard
          title="Total Orders"
          value={stats.totalOrders}
          icon="📦"
          color="purple"
        />
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Services
            </label>
            <input
              type="text"
              placeholder="Search by name, description, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="Marketing">Marketing</option>
              <option value="Design">Design</option>
              <option value="Development">Development</option>
              <option value="Writing">Writing</option>
              <option value="Media">Media</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => {
                setSearchTerm('');
                setFilterCategory('all');
                setFilterStatus('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {currentServices.map((service) => (
          <Card key={service.id} className="overflow-hidden" hover>
            <div className="relative">
              <div className="text-6xl text-center py-8 bg-gray-50">{service.icon}</div>
              {service.featured && (
                <div className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  Featured
                </div>
              )}
              <div className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(service.status)}`}>
                {service.status}
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(service.category)}`}>
                  {service.category}
                </span>
                <div className="flex">{renderStars(service.rating)}</div>
              </div>
              
              <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{service.name}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{service.description}</p>
              
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-green-600">${service.price}</span>
                  {service.originalPrice > service.price && (
                    <span className="text-sm text-gray-500 line-through">${service.originalPrice}</span>
                  )}
                </div>
                <span className="text-sm text-gray-500">({service.reviews} reviews)</span>
              </div>
              
              <div className="text-sm text-gray-600 mb-4">
                <div>Orders: {service.totalOrders}</div>
                <div>Revenue: ${service.revenue.toFixed(2)}</div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleViewService(service)}
                  className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition duration-300 text-sm font-semibold"
                >
                  View
                </button>
                <button
                  onClick={() => handleEditService(service)}
                  className="bg-gray-100 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-200 transition duration-300 text-sm font-semibold"
                >
                  Edit
                </button>
              </div>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <label className="text-sm text-gray-600">Featured:</label>
                  <input
                    type="checkbox"
                    checked={service.featured}
                    onChange={() => handleFeaturedToggle(service.id)}
                    className="rounded"
                  />
                </div>
                
                <select
                  value={service.status}
                  onChange={(e) => handleStatusChange(service.id, e.target.value)}
                  className="text-xs border border-gray-300 rounded px-2 py-1"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="draft">Draft</option>
                </select>
                
                <button
                  onClick={() => handleDeleteService(service)}
                  className="text-red-600 hover:text-red-900 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Card>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {indexOfFirstService + 1} to {Math.min(indexOfLastService, filteredServices.length)} of {filteredServices.length} results
            </div>
            <div className="flex space-x-2">
              <Button
                variant="secondary"
                size="small"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </Button>
              {[...Array(totalPages)].map((_, i) => (
                <Button
                  key={i + 1}
                  variant={currentPage === i + 1 ? "primary" : "secondary"}
                  size="small"
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </Button>
              ))}
              <Button
                variant="secondary"
                size="small"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Service Details Modal */}
      <Modal
        isOpen={showServiceModal}
        onClose={() => setShowServiceModal(false)}
        title={selectedService ? `Service Details - ${selectedService.name}` : 'Service Details'}
        size="large"
      >
        {selectedService && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Basic Information</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Name:</span> {selectedService.name}</div>
                  <div><span className="font-medium">Category:</span> {selectedService.category}</div>
                  <div><span className="font-medium">Description:</span> {selectedService.description}</div>
                  <div><span className="font-medium">Created:</span> {selectedService.createdDate}</div>
                  <div><span className="font-medium">Last Updated:</span> {selectedService.lastUpdated}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Pricing & Status</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Price:</span> ${selectedService.price}</div>
                  <div><span className="font-medium">Original Price:</span> ${selectedService.originalPrice}</div>
                  <div>
                    <span className="font-medium">Status:</span>
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedService.status)}`}>
                      {selectedService.status}
                    </span>
                  </div>
                  <div><span className="font-medium">Featured:</span> {selectedService.featured ? 'Yes' : 'No'}</div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Performance</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Total Orders:</span> {selectedService.totalOrders}</div>
                  <div><span className="font-medium">Revenue:</span> ${selectedService.revenue.toFixed(2)}</div>
                  <div><span className="font-medium">Rating:</span> {selectedService.rating}/5</div>
                  <div><span className="font-medium">Reviews:</span> {selectedService.reviews}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteService}
        title="Delete Service"
        message={`Are you sure you want to delete "${serviceToDelete?.name}"? This action cannot be undone.`}
        type="danger"
        confirmText="Delete"
        cancelText="Cancel"
      />

      {/* Add Service Modal */}
      <FormModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={(e) => {
          e.preventDefault();
          // Handle form submission here
          setShowAddModal(false);
        }}
        title="Add New Service"
        submitText="Create Service"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Service Name
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter service name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Select category</option>
              <option value="Marketing">Marketing</option>
              <option value="Design">Design</option>
              <option value="Development">Development</option>
              <option value="Writing">Writing</option>
              <option value="Media">Media</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter service description"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price
              </label>
              <input
                type="number"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Original Price
              </label>
              <input
                type="number"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input type="checkbox" className="rounded mr-2" />
              <span className="text-sm text-gray-700">Featured Service</span>
            </label>
            
            <label className="flex items-center">
              <input type="checkbox" className="rounded mr-2" defaultChecked />
              <span className="text-sm text-gray-700">Active</span>
            </label>
          </div>
        </div>
      </FormModal>
    </div>
  );
};

export default ManageServices;