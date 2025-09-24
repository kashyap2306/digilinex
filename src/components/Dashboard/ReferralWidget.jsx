import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { getUserStats, getUserCommissions } from '../../firebase/firestore';
import { 
  generateReferralLink, 
  copyToClipboard, 
  shareReferralLink, 
  formatCurrency,
  calculateUserLevel,
  getLevelColor
} from '../../utils/referralUtils';
import Card from '../Common/Card';
import Button from '../Common/Button';

const ReferralWidget = () => {
  const { user } = useAuth();
  const [referralData, setReferralData] = useState({
    referralCode: '',
    totalReferrals: 0,
    totalEarnings: 0,
    commissions: [],
    level: 'Starter'
  });
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const loadReferralData = async () => {
      if (!user?.uid) return;
      
      setLoading(true);
      try {
        const [statsResult, commissionsResult] = await Promise.all([
          getUserStats(user.uid),
          getUserCommissions(user.uid)
        ]);

        if (statsResult.success) {
          const stats = statsResult.data;
          const commissions = commissionsResult.success ? commissionsResult.data : [];
          const level = calculateUserLevel(stats.totalReferrals, stats.user.commissionEarned || 0);

          setReferralData({
            referralCode: stats.user.referralCode || '',
            totalReferrals: stats.totalReferrals,
            totalEarnings: stats.user.commissionEarned || 0,
            commissions: commissions.slice(0, 5), // Show latest 5 commissions
            level
          });
        }
      } catch (error) {
        console.error('Error loading referral data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadReferralData();
  }, [user?.uid]);

  const handleCopyReferralLink = async () => {
    if (!referralData.referralCode) return;
    
    const referralLink = generateReferralLink(referralData.referralCode);
    const success = await copyToClipboard(referralLink);
    
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareReferralLink = async () => {
    if (!referralData.referralCode) return;
    
    const referralLink = generateReferralLink(referralData.referralCode);
    await shareReferralLink(referralLink, 'Join DigiLinex with my referral link!');
  };

  if (loading) {
    return (
      <Card className="animate-pulse">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">Referral Program</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(referralData.level)}`}>
          {referralData.level}
        </span>
      </div>

      {/* Referral Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {referralData.totalReferrals}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Referrals</div>
        </div>
        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {formatCurrency(referralData.totalEarnings)}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Earnings</div>
        </div>
      </div>

      {/* Referral Code */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Your Referral Code
        </label>
        <div className="flex items-center space-x-2">
          <div className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm">
            {referralData.referralCode || 'Loading...'}
          </div>
          <Button
            onClick={handleCopyReferralLink}
            className={`px-4 py-2 text-sm transition-all duration-200 ${
              copied 
                ? 'bg-green-600 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {copied ? '✓ Copied!' : 'Copy Link'}
          </Button>
        </div>
      </div>

      {/* Share Buttons */}
      <div className="flex space-x-2 mb-6">
        <Button
          onClick={handleShareReferralLink}
          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 flex items-center justify-center space-x-2"
        >
          <span>📱</span>
          <span>Share</span>
        </Button>
        <Button
          onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Join DigiLinex and start earning! Use my referral link: ${generateReferralLink(referralData.referralCode)}`)}`)}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white flex items-center justify-center space-x-2"
        >
          <span>💬</span>
          <span>WhatsApp</span>
        </Button>
      </div>

      {/* Recent Commissions */}
      {referralData.commissions.length > 0 && (
        <div>
          <h4 className="font-medium text-gray-900 dark:text-white mb-3">Recent Commissions</h4>
          <div className="space-y-2">
            {referralData.commissions.map((commission) => (
              <motion.div
                key={commission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg"
              >
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    Commission Earned
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {commission.createdAt?.toDate?.()?.toLocaleDateString() || 'Recent'}
                  </div>
                </div>
                <div className="text-green-600 dark:text-green-400 font-semibold">
                  +{formatCurrency(commission.amount)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* How it Works */}
      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h4 className="font-medium text-gray-900 dark:text-white mb-2">How it Works</h4>
        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>• Share your referral link with friends</li>
          <li>• Earn 10% commission on their first purchase</li>
          <li>• Get paid instantly to your wallet</li>
          <li>• No limits on referrals or earnings</li>
        </ul>
      </div>
    </Card>
  );
};

export default ReferralWidget;