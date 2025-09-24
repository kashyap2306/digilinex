import React, { useState } from 'react';

const Affiliate = () => {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock data - will be replaced with Firebase data
  const affiliateData = {
    referralCode: 'JOHN1234',
    totalReferrals: 15,
    activeReferrals: 12,
    totalCommissions: 3420.50,
    pendingCommissions: 245.75,
    currentLevel: 'Silver',
    nextLevel: 'Gold',
    progressToNext: 65
  };

  const referrals = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', joinDate: '2024-01-10', status: 'Active', commissions: 125.50 },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', joinDate: '2024-01-08', status: 'Active', commissions: 89.25 },
    { id: 3, name: 'Carol Davis', email: 'carol@example.com', joinDate: '2024-01-05', status: 'Inactive', commissions: 45.00 }
  ];

  const commissionHistory = [
    { id: 1, referral: 'Alice Johnson', service: 'Web Development', amount: 45.00, date: '2024-01-15', status: 'Paid' },
    { id: 2, referral: 'Bob Smith', service: 'Digital Marketing', amount: 30.00, date: '2024-01-14', status: 'Pending' },
    { id: 3, referral: 'Alice Johnson', service: 'SEO Package', amount: 55.50, date: '2024-01-12', status: 'Paid' }
  ];

  const levels = [
    { name: 'Beginner', minReferrals: 0, commission: '5%', color: 'bg-gray-500' },
    { name: 'Bronze', minReferrals: 5, commission: '8%', color: 'bg-orange-600' },
    { name: 'Silver', minReferrals: 10, commission: '12%', color: 'bg-gray-400' },
    { name: 'Gold', minReferrals: 20, commission: '15%', color: 'bg-yellow-500' },
    { name: 'Diamond', minReferrals: 50, commission: '20%', color: 'bg-blue-500' }
  ];

  const copyReferralLink = () => {
    const referralLink = `https://digilinex.com/ref/${affiliateData.referralCode}`;
    navigator.clipboard.writeText(referralLink);
    alert('Referral link copied to clipboard!');
  };

  const shareOnSocial = (platform) => {
    const referralLink = `https://digilinex.com/ref/${affiliateData.referralCode}`;
    const message = "Join DigiLinex and start earning with digital services!";
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(referralLink)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(referralLink)}`;
        break;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Affiliate Program</h1>
        
        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'overview', name: 'Overview' },
                { id: 'referrals', name: 'My Referrals' },
                { id: 'commissions', name: 'Commission History' },
                { id: 'levels', name: 'Levels & Rewards' }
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
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Referrals</p>
                    <p className="text-2xl font-bold text-gray-900">{affiliateData.totalReferrals}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Commissions</p>
                    <p className="text-2xl font-bold text-gray-900">${affiliateData.totalCommissions}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <span className="text-2xl">⏳</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-gray-900">${affiliateData.pendingCommissions}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Current Level</p>
                    <p className="text-2xl font-bold text-gray-900">{affiliateData.currentLevel}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Referral Link Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Referral Link</h2>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex-1">
                  <input
                    type="text"
                    value={`https://digilinex.com/ref/${affiliateData.referralCode}`}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                  />
                </div>
                <button
                  onClick={copyReferralLink}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300"
                >
                  Copy Link
                </button>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => shareOnSocial('facebook')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300"
                >
                  📘 Facebook
                </button>
                <button
                  onClick={() => shareOnSocial('twitter')}
                  className="bg-blue-400 text-white px-4 py-2 rounded-md hover:bg-blue-500 transition duration-300"
                >
                  🐦 Twitter
                </button>
                <button
                  onClick={() => shareOnSocial('linkedin')}
                  className="bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition duration-300"
                >
                  💼 LinkedIn
                </button>
              </div>
            </div>

            {/* Level Progress */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Level Progress</h2>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {affiliateData.currentLevel} → {affiliateData.nextLevel}
                </span>
                <span className="text-sm text-gray-500">
                  {affiliateData.progressToNext}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${affiliateData.progressToNext}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {20 - affiliateData.totalReferrals} more referrals to reach {affiliateData.nextLevel} level
              </p>
            </div>
          </div>
        )}

        {/* Referrals Tab */}
        {activeTab === 'referrals' && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">My Referrals</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Join Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Commissions Earned
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {referrals.map((referral) => (
                    <tr key={referral.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {referral.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {referral.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {referral.joinDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          referral.status === 'Active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {referral.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        ${referral.commissions}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Commission History Tab */}
        {activeTab === 'commissions' && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Commission History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Referral
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Service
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
                  {commissionHistory.map((commission) => (
                    <tr key={commission.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {commission.referral}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {commission.service}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        ${commission.amount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {commission.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          commission.status === 'Paid' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {commission.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Levels Tab */}
        {activeTab === 'levels' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Affiliate Levels & Rewards</h2>
            <div className="space-y-4">
              {levels.map((level, index) => (
                <div
                  key={level.name}
                  className={`border rounded-lg p-4 ${
                    level.name === affiliateData.currentLevel
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-4 h-4 rounded-full ${level.color} mr-3`}></div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{level.name}</h3>
                        <p className="text-sm text-gray-600">
                          {level.minReferrals}+ referrals required
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {level.commission}
                      </div>
                      <div className="text-sm text-gray-500">Commission Rate</div>
                    </div>
                  </div>
                  {level.name === affiliateData.currentLevel && (
                    <div className="mt-2 text-sm text-blue-600 font-medium">
                      ✓ Current Level
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Affiliate;