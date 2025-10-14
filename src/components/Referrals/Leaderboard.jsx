import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { TrophyIcon, CurrencyRupeeIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { formatCurrency as fmtCurrency } from '../../utils/referralUtils';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, orderBy('totalEarnings', 'desc'), limit(10));
    const unsub = onSnapshot(q, (snapshot) => {
      const rows = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setLeaders(rows);
      setLoading(false);
    });
    return () => { try { unsub(); } catch {} };
  }, []);

  if (loading) {
    return (
      <div className="text-center py-8">
        <TrophyIcon className="w-12 h-12 text-purple-500 mx-auto mb-3" />
        <p className="text-gray-400">Loading leaderboard...</p>
      </div>
    );
  }

  if (leaders.length === 0) {
    return (
      <div className="text-center py-8">
        <TrophyIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-white mb-2">No leaders yet</h3>
        <p className="text-gray-400">Start referring to climb the ranks!</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-gray-800">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Rank</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">User</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Earnings</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Level</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Referrals</th>
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-700">
          {leaders.map((u, idx) => (
            <tr key={u.id} className="hover:bg-gray-800/60 transition">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${idx < 3 ? 'bg-purple-900 text-purple-200' : 'bg-gray-800 text-gray-300'}`}>{idx + 1}</span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center shadow-neon">
                    <span className="text-white font-semibold">{u.fullName?.charAt(0) || 'U'}</span>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-white">{u.fullName || 'User'}</div>
                    <div className="text-xs text-gray-400">{u.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-green-400 font-semibold">{fmtCurrency(u.totalEarnings || 0)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-purple-400">Level {u.level || 1}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-400">{u.referralCount || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;