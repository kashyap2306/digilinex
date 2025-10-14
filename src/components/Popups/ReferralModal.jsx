import React, { useEffect, useState } from 'react';

const ReferralModal = ({ isOpen, defaultCode = '', onSubmit, onClose }) => {
  const [code, setCode] = useState('');

  useEffect(() => {
    setCode(defaultCode || '');
  }, [defaultCode]);

  if (!isOpen) return null;

  const handleSave = () => {
    const trimmed = (code || '').trim().toUpperCase();
    onSubmit(trimmed);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-md rounded-xl bg-gray-900 border border-gray-700 shadow-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-2">Add Referral Code</h3>
        <p className="text-sm text-gray-400 mb-4">
          Enter a referral code if you have one. This is optional and can be added later in Settings.
        </p>

        <label className="block text-sm font-medium mb-1 text-gray-300">Referral Code (Optional)</label>
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="e.g. DLX12345"
          className="w-full px-4 py-3 rounded-lg border transition-colors border-gray-600 bg-gray-800 text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            Skip
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReferralModal;