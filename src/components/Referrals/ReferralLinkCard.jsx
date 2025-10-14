import React, { useMemo, useState } from 'react';
import { ClipboardDocumentIcon, CheckIcon, ShareIcon, LinkIcon } from '@heroicons/react/24/outline';
import { generateReferralLink, copyToClipboard, shareReferralLink } from '../../utils/referralUtils';

const ReferralLinkCard = ({ referralCode, userId }) => {
  const [copied, setCopied] = useState(false);
  const referralLink = useMemo(() => generateReferralLink(referralCode, userId), [referralCode, userId]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(referralLink);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const handleShare = async () => {
    await shareReferralLink(referralLink);
  };

  return (
    <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-4 md:p-6">
      <div className="flex items-center gap-3 mb-3">
        <LinkIcon className="w-6 h-6 text-cyan-400" />
        <h3 className="text-white text-lg font-semibold">Your Referral Link</h3>
      </div>
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1">
          <div className="bg-gray-900 rounded-lg px-3 py-2 text-cyan-300 text-sm break-all select-all">
            {referralLink}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleCopy} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm">
            {copied ? <CheckIcon className="w-5 h-5" /> : <ClipboardDocumentIcon className="w-5 h-5" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button onClick={handleShare} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white text-sm">
            <ShareIcon className="w-5 h-5" />
            Share
          </button>
        </div>
      </div>
      <p className="mt-3 text-gray-400 text-xs">Invite friends using this link. It includes your user ID for tracking.</p>
    </div>
  );
};

export default ReferralLinkCard;