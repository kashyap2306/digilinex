import React, { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { AuthContext } from '../../context/AuthContext';

const TransactionsAdmin = () => {
  const { user } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const q = query(
        collection(db, 'transactions'),
        orderBy('createdAt', 'desc')
      );
      const unsub = onSnapshot(q, (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setTransactions(list);
        setLoading(false);
      }, (err) => {
        setError(err.message);
        setLoading(false);
      });
      return () => unsub();
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  }, []);

  const handleUpdateStatus = async (txId, status) => {
    try {
      await updateDoc(doc(db, 'transactions', txId), { status });
    } catch (e) {
      setError(e.message);
    }
  };

  if (!user?.isAdmin) {
    return (
      <div className="p-6">
        <p className="text-red-600">Access denied. Admins only.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-gray-900">Transactions</h1>
      </div>
      {loading && <p className="text-gray-500">Loading transactions…</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && (
        <div className="space-y-3">
          {transactions.map((tx) => (
            <motion.div key={tx.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white/70 backdrop-blur rounded-xl p-4 ring-1 ring-gray-200 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-gray-500">{tx.userEmail || tx.userId}</p>
                <p className="text-gray-900 font-medium">{tx.currency} {tx.amount}</p>
                <p className="text-xs text-gray-500">Method: {tx.method}</p>
                {tx.txHash && <p className="text-xs text-gray-500">TX: <code className="break-all">{tx.txHash}</code></p>}
                {tx.referenceId && <p className="text-xs text-gray-500">Ref: {tx.referenceId}</p>}
                <p className="text-xs">
                  Status: <span className={`font-medium ${tx.status === 'approved' ? 'text-green-600' : tx.status === 'rejected' ? 'text-red-600' : 'text-yellow-600'}`}>{tx.status}</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => handleUpdateStatus(tx.id, 'approved')} className="px-3 py-2 rounded-lg bg-green-600 text-white">Approve</button>
                <button onClick={() => handleUpdateStatus(tx.id, 'rejected')} className="px-3 py-2 rounded-lg bg-red-600 text-white">Reject</button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionsAdmin;