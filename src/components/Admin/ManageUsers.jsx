import React, { useState, useEffect } from 'react';
import Card, { StatsCard } from '../Common/Card';
import Modal, { ConfirmationModal, FormModal } from '../Common/Modal';
import Button from '../Common/Button';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  // const [filterLevel, setFilterLevel] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(10);

  // Mock user data
  useEffect(() => {
    const mockUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        status: 'active',
        // level: 'Diamond',
        referralCode: 'JD123456',
        totalReferrals: 25,
        totalCommission: 1250.00,
        walletBalance: 850.50,
        joinDate: '2024-01-15',
        lastLogin: '2024-01-20',
        orders: 12,
        avatar: '👨‍💼'
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+1234567891',
        status: 'active',
        // level: 'Gold',
        referralCode: 'JS789012',
        totalReferrals: 18,
        totalCommission: 900.00,
        walletBalance: 650.25,
        joinDate: '2024-01-10',
        lastLogin: '2024-01-19',
        orders: 8,
        avatar: '👩‍💼'
      },
      {
        id: 3,
        name: 'Mike Johnson',
        email: 'mike@example.com',
        phone: '+1234567892',
        status: 'suspended',
        // level: 'Silver',
        referralCode: 'MJ345678',
        totalReferrals: 12,
        totalCommission: 600.00,
        walletBalance: 320.75,
        joinDate: '2024-01-05',
        lastLogin: '2024-01-18',
        orders: 5,
        avatar: '👨‍💻'
      },
      {
        id: 4,
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        phone: '+1234567893',
        status: 'active',
        // level: 'Bronze',
        referralCode: 'SW901234',
        totalReferrals: 8,
        totalCommission: 400.00,
        walletBalance: 180.00,
        joinDate: '2023-12-20',
        lastLogin: '2024-01-17',
        orders: 3,
        avatar: '👩‍🎨'
      },
      {
        id: 5,
        name: 'David Brown',
        email: 'david@example.com',
        phone: '+1234567894',
        status: 'inactive',
        // level: 'Beginner',
        referralCode: 'DB567890',
        totalReferrals: 2,
        totalCommission: 100.00,
        walletBalance: 50.00,
        joinDate: '2023-12-01',
        lastLogin: '2023-12-15',
        orders: 1,
        avatar: '👨‍🔧'
      }
    ];
    setUsers(mockUsers);
    setFilteredUsers(mockUsers);
  }, []);

  // Filter users based on search and filters
  useEffect(() => {
    let filtered = users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           user.referralCode.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
      // const matchesLevel = filterLevel === 'all' || user.level === filterLevel;
      
      return matchesSearch && matchesStatus; // && matchesLevel;
    });
    
    setFilteredUsers(filtered);
    setCurrentPage(1);
  }, [searchTerm, filterStatus, users]); // , filterLevel

  // Calculate statistics
  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    suspendedUsers: users.filter(u => u.status === 'suspended').length,
    totalCommissions: users.reduce((sum, u) => sum + u.totalCommission, 0)
  };

  // Pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  const handleDeleteUser = (user) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const confirmDeleteUser = () => {
    setUsers(users.filter(u => u.id !== userToDelete.id));
    setShowDeleteModal(false);
    setUserToDelete(null);
  };

  const handleStatusChange = (userId, newStatus) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'suspended': return 'text-red-600 bg-red-100';
      case 'inactive': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // const getLevelColor = (level) => {
  //   switch (level) {
  //     case 'Diamond': return 'text-purple-600 bg-purple-100';
  //     case 'Gold': return 'text-yellow-600 bg-yellow-100';
  //     case 'Silver': return 'text-gray-600 bg-gray-100';
  //     case 'Bronze': return 'text-orange-600 bg-orange-100';
  //     case 'Beginner': return 'text-blue-600 bg-blue-100';
  //     default: return 'text-gray-600 bg-gray-100';
  //   }
  // };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Users</h1>
          <p className="text-gray-600 mt-1">Monitor and manage user accounts</p>
        </div>
        <Button variant="primary">
          Add New User
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={stats.totalUsers}
          icon="👥"
          color="blue"
        />
        <StatsCard
          title="Active Users"
          value={stats.activeUsers}
          icon="✅"
          color="green"
        />
        <StatsCard
          title="Suspended Users"
          value={stats.suspendedUsers}
          icon="⚠️"
          color="red"
        />
        <StatsCard
          title="Total Commissions"
          value={`$${stats.totalCommissions.toFixed(2)}`}
          icon="💰"
          color="yellow"
        />
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Users
            </label>
            <input
              type="text"
              placeholder="Search by name, email, or referral code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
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
              <option value="suspended">Suspended</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Level
            </label>
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Levels</option>
              <option value="Diamond">Diamond</option>
              <option value="Gold">Gold</option>
              <option value="Silver">Silver</option>
              <option value="Bronze">Bronze</option>
              <option value="Beginner">Beginner</option>
            </select>
          </div> */}
          
          <div className="flex items-end">
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => {
                setSearchTerm('');
                setFilterStatus('all');
                // setFilterLevel('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Users Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status & Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Wallet
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">{user.avatar}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">ID: {user.id}</div>
                        <div className="text-sm text-gray-500">Code: {user.referralCode}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{user.email}</div>
                    <div className="text-sm text-gray-500">{user.phone}</div>
                    <div className="text-sm text-gray-500">Joined: {user.joinDate}</div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col space-y-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                      {/* <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(user.level)}`}>
                        {user.level}
                      </span> */}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>Referrals: {user.totalReferrals}</div>
                    <div>Orders: {user.orders}</div>
                    <div>Commission: ${user.totalCommission.toFixed(2)}</div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="font-semibold text-green-600">
                      ${user.walletBalance.toFixed(2)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Last login: {user.lastLogin}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewUser(user)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleEditUser(user)}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        Edit
                      </button>
                      <select
                        value={user.status}
                        onChange={(e) => handleStatusChange(user.id, e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1"
                      >
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                        <option value="inactive">Inactive</option>
                      </select>
                      <button
                        onClick={() => handleDeleteUser(user)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200">
            <div className="text-sm text-gray-700">
              Showing {indexOfFirstUser + 1} to {Math.min(indexOfLastUser, filteredUsers.length)} of {filteredUsers.length} results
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
        )}
      </Card>

      {/* User Details Modal */}
      <Modal
        isOpen={showUserModal}
        onClose={() => setShowUserModal(false)}
        title={selectedUser ? `User Details - ${selectedUser.name}` : 'User Details'}
        size="large"
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Personal Information</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Name:</span> {selectedUser.name}</div>
                  <div><span className="font-medium">Email:</span> {selectedUser.email}</div>
                  <div><span className="font-medium">Phone:</span> {selectedUser.phone}</div>
                  <div><span className="font-medium">Join Date:</span> {selectedUser.joinDate}</div>
                  <div><span className="font-medium">Last Login:</span> {selectedUser.lastLogin}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Account Status</h4>
                <div className="space-y-2">
                  <div>
                    <span className="font-medium">Status:</span>
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedUser.status)}`}>
                      {selectedUser.status}
                    </span>
                  </div>
                  {/* <div>
                    <span className="font-medium">Level:</span>
                    <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(selectedUser.level)}`}>
                      {selectedUser.level}
                    </span>
                  </div> */}
                  <div><span className="font-medium">Referral Code:</span> {selectedUser.referralCode}</div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Performance</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Total Referrals:</span> {selectedUser.totalReferrals}</div>
                  <div><span className="font-medium">Total Orders:</span> {selectedUser.orders}</div>
                  <div><span className="font-medium">Total Commission:</span> ${selectedUser.totalCommission.toFixed(2)}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Wallet</h4>
                <div className="space-y-2">
                  <div><span className="font-medium">Balance:</span> ${selectedUser.walletBalance.toFixed(2)}</div>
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
        onConfirm={confirmDeleteUser}
        title="Delete User"
        message={`Are you sure you want to delete ${userToDelete?.name}? This action cannot be undone.`}
        type="danger"
        confirmText="Delete"
        cancelText="Cancel"
      />
    </div>
  );
};

export default ManageUsers;