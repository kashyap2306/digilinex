import React, { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, query, where, orderBy } from 'firebase/firestore';
import { db } from '../../firebase/config';

const MyReferralsTable = ({ userId }) => {
  const [l1, setL1] = useState([]);
  const [l2, setL2] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    const usersRef = collection(db, 'users');
    const l1Query = query(usersRef, where('referredBy', '==', userId), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(l1Query, (snap) => {
      const l1Docs = snap.docs.map(d => ({ id: d.id, ...d.data(), level: 1 }));
      setL1(l1Docs);
    });
    return () => unsubscribe();
  }, [userId]);

  // Watch L2 referrals derived from current L1 set, using batched 'in' queries (max 10)
  useEffect(() => {
    if (!l1.length) {
      setL2([]);
      setLoading(false);
      return;
    }
    const usersRef = collection(db, 'users');
    const unsubs = [];
    const l1Ids = l1.map(r => r.id);
    const batches = [];
    for (let i = 0; i < l1Ids.length; i += 10) {
      batches.push(l1Ids.slice(i, i + 10));
    }
    batches.forEach(batch => {
      const l2Query = query(usersRef, where('referredBy', 'in', batch));
      const unsub = onSnapshot(l2Query, (snap) => {
        const l2Docs = snap.docs.map(d => ({ id: d.id, ...d.data(), level: 2 }));
        // Merge batches uniquely
        setL2(prev => {
          const merged = [...prev.filter(x => !batch.includes(x.referredBy)), ...l2Docs];
          // Deduplicate by id
          const seen = new Set();
          return merged.filter(doc => (seen.has(doc.id) ? false : (seen.add(doc.id), true)));
        });
      });
      unsubs.push(unsub);
    });
    setLoading(false);
    return () => unsubs.forEach(u => u());
  }, [l1]);

  const rows = useMemo(() => {
    const computeDlx = (level) => (level === 1 ? 10 : 2);
    const formatDate = (ts) => {
      if (!ts) return '';
      const d = ts?.toDate?.() || new Date(ts);
      return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
    };
    const l1Rows = l1.map(r => ({
      sr: '',
      userId: r.id,
      name: r.name || r.fullName || '-',
      email: r.email || '-',
      phone: r.phone || '-',
      joiningDate: formatDate(r.createdAt),
      dlxEarned: computeDlx(1),
      level: 1,
    }));
    const l2Rows = l2.map(r => ({
      sr: '',
      userId: r.id,
      name: r.name || r.fullName || '-',
      email: r.email || '-',
      phone: r.phone || '-',
      joiningDate: formatDate(r.createdAt),
      dlxEarned: computeDlx(2),
      level: 2,
    }));
    const combined = [...l1Rows, ...l2Rows];
    return combined.map((row, idx) => ({ ...row, sr: idx + 1 }));
  }, [l1, l2]);

  return (
    <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-4 md:p-6">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-white text-lg font-semibold">My Referrals</span>
        {loading && <span className="text-xs text-gray-400">Loading...</span>}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-gray-400">
              <th className="text-left py-2 px-2">SR</th>
              <th className="text-left py-2 px-2">User ID</th>
              <th className="text-left py-2 px-2">Name</th>
              <th className="text-left py-2 px-2">Email</th>
              <th className="text-left py-2 px-2">Phone</th>
              <th className="text-left py-2 px-2">Joining Date</th>
              <th className="text-left py-2 px-2">DLX Earned</th>
              <th className="text-left py-2 px-2">Level</th>
            </tr>
          </thead>
          <tbody className="text-white">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-4 text-center text-gray-400">No referrals yet</td>
              </tr>
            ) : (
              rows.map(r => (
                <tr key={`${r.level}-${r.userId}`} className="border-t border-gray-700/60">
                  <td className="py-2 px-2">{r.sr}</td>
                  <td className="py-2 px-2 font-mono text-xs break-all">{r.userId}</td>
                  <td className="py-2 px-2">{r.name}</td>
                  <td className="py-2 px-2">{r.email}</td>
                  <td className="py-2 px-2">{r.phone}</td>
                  <td className="py-2 px-2">{r.joiningDate}</td>
                  <td className="py-2 px-2">{r.dlxEarned}</td>
                  <td className="py-2 px-2">L{r.level}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-gray-400 text-xs">Table updates live as new referrals join. Scroll on mobile.</p>
    </div>
  );
};

export default MyReferralsTable;