import React, { useState } from 'react';

const Wallet = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState('bank');

  // Mock wallet data - will be replaced with Firebase data
  const walletData = {
    balance: 1250.75,
    pendingBalance: 245.50,
    totalEarned: 3420.25,
    totalWithdrawn: 1924.00,
    minimumWithdraw: 50
  };

  const transactions = [
    { id: 1, type: 'Commission', amount: 125.00, date: '2024-01-15', status: 'Completed', description: 'Web Development referral' },
    { id: 2, type: 'Withdrawal', amount: -500.00, date: '2024-01-14', status: 'Completed', description: 'Bank transfer' },
    { id: 3, type: 'Commission', amount: 75.50, date: '2024-01-13', status: 'Completed', description: 'Digital Marketing referral' },
    { id: 4, type: 'Commission', amount: 45.25, date: '2024-01-12', status: 'Pending', description: 'SEO service referral' },
    { id: 5, type: 'Withdrawal', amount: -200.00, date: '2024-01-10', status: 'Completed', description: 'PayPal transfer' }
  ];

  const withdrawalMethods = [
    { id: 'bank', name: 'Bank Transfer', fee: '2%', minAmount: 50, processingTime: '3-5 business days' },
    { id: 'paypal', name: 'PayPal', fee: '3%', minAmount: 25, processingTime: '1-2 business days' },
    { id: 'crypto', name: 'Cryptocurrency', fee: '1%', minAmount: 100, processingTime: '24 hours' }
  ];

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    const method = withdrawalMethods.find(m => m.id === withdrawMethod);
    
    if (amount < method.minAmount) {
      alert(`Minimum withdrawal amount for ${method.name} is $${method.minAmount}`);
      return;
    }
    
    if (amount > walletData.balance) {
      alert('Insufficient balance');
      return;
    }
    
    // Withdrawal logic will be implemented here
    console.log(`Withdrawing $${amount} via ${method.name}`);
    alert('Withdrawal request submitted successfully!');
    setWithdrawAmount('');
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'Commission':
        return '💰';
      case 'Withdrawal':
        return '📤';
      case 'Bonus':
        return '🎁';
      default:
        return '💳';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Wallet</h1>
        
        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'overview', name: 'Overview' },
                { id: 'transactions', name: 'Transactions' },
                { id: 'withdraw', name: 'Withdraw' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Balance Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Available Balance</p>
                    <p className="text-2xl font-bold text-green-600">${walletData.balance}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <span className="text-2xl">⏳</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Pending Balance</p>
                    <p className="text-2xl font-bold text-yellow-600">${walletData.pendingBalance}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <span className="text-2xl">📈</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Earned</p>
                    <p className="text-2xl font-bold text-blue-600">${walletData.totalEarned}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <span className="text-2xl">📤</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Withdrawn</p>
                    <p className="text-2xl font-bold text-purple-600">${walletData.totalWithdrawn}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('withdraw')}
                  className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition duration-300 text-center"
                >
                  <div className="text-2xl mb-2">💸</div>
                  <div className="font-semibold">Withdraw Funds</div>
                </button>
                
                <button
                  onClick={() => setActiveTab('transactions')}
                  className="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition duration-300 text-center"
                >
                  <div className="text-2xl mb-2">📊</div>
                  <div className="font-semibold">View Transactions</div>
                </button>
                
                <button className="bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700 transition duration-300 text-center">
                  <div className="text-2xl mb-2">📄</div>
                  <div className="font-semibold">Download Statement</div>
                </button>
              </div>
            </div>

            {/* Recent Transactions Preview */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
                <button
                  onClick={() => setActiveTab('transactions')}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {transactions.slice(0, 3).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="text-2xl mr-3">{getTransactionIcon(transaction.type)}</div>
                      <div>
                        <div className="font-medium text-gray-900">{transaction.description}</div>
                        <div className="text-sm text-gray-500">{transaction.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${
                        transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount)}
                      </div>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Transaction History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Transaction
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="text-2xl mr-3">{getTransactionIcon(transaction.type)}</div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{transaction.type}</div>
                            <div className="text-sm text-gray-500">{transaction.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-semibold ${
                          transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {transaction.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Withdraw Tab */}
        {activeTab === 'withdraw' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Withdrawal Form */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Withdraw Funds</h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Withdrawal Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.00"
                    min={walletData.minimumWithdraw}
                    max={walletData.balance}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Available balance: ${walletData.balance}
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Withdrawal Method
                </label>
                <div className="space-y-3">
                  {withdrawalMethods.map((method) => (
                    <div
                      key={method.id}
                      className={`border rounded-lg p-3 cursor-pointer transition duration-300 ${
                        withdrawMethod === method.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setWithdrawMethod(method.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{method.name}</h4>
                          <p className="text-sm text-gray-500">
                            Fee: {method.fee} • Min: ${method.minAmount} • {method.processingTime}
                          </p>
                        </div>
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          withdrawMethod === method.id
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-300'
                        }`}>
                          {withdrawMethod === method.id && (
                            <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleWithdraw}
                disabled={!withdrawAmount || parseFloat(withdrawAmount) < walletData.minimumWithdraw}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Withdrawal Request
              </button>
            </div>

            {/* Withdrawal Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Withdrawal Information</h2>
              
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">💡 Important Notes</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Minimum withdrawal amount: ${walletData.minimumWithdraw}</li>
                    <li>• Withdrawals are processed within 24-48 hours</li>
                    <li>• Fees vary by withdrawal method</li>
                    <li>• You'll receive an email confirmation</li>
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-900 mb-2">✅ Processing Times</h3>
                  <div className="text-sm text-green-800 space-y-1">
                    <div className="flex justify-between">
                      <span>Bank Transfer:</span>
                      <span>3-5 business days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>PayPal:</span>
                      <span>1-2 business days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cryptocurrency:</span>
                      <span>24 hours</span>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-900 mb-2">⚠️ Fees Structure</h3>
                  <div className="text-sm text-yellow-800 space-y-1">
                    <div className="flex justify-between">
                      <span>Bank Transfer:</span>
                      <span>2% fee</span>
                    </div>
                    <div className="flex justify-between">
                      <span>PayPal:</span>
                      <span>3% fee</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cryptocurrency:</span>
                      <span>1% fee</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wallet;