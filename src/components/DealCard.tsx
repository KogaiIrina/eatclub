'use client';

import { useState } from 'react';
import { Deal } from '@/types';
import { Zap } from 'lucide-react';
import { OFFER_TYPES } from '@/lib/constants';
import DealTimeText from './DealTimeText';

interface Props {
  deal: Deal;
}

export default function DealCard({ deal }: Props) {
  const [isRedeemed, setIsRedeemed] = useState(false);

  const handleRedeem = () => {
    setIsRedeemed(true);
  };

  return (
    <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          {deal.lightning && <Zap size={16} className="text-[var(--color-accent-yellow)] fill-current" />}
          <span className="bg-[var(--color-accent-yellow)] text-black font-semibold px-2 py-1 rounded text-sm">{deal.discount}% Off</span>
          <span className="text-xl font-medium text-[var(--color-text-primary)]">
            {deal.dineIn ? OFFER_TYPES.DINE_IN : OFFER_TYPES.TAKEAWAY}
          </span>
        </div>
        <div className="text-sm text-[var(--color-text-secondary)]">
          <DealTimeText deal={deal} />
        </div>
      </div>
      <button
        onClick={handleRedeem}
        disabled={isRedeemed}
        className={`w-full md:w-auto px-10 py-3 rounded-xl border font-medium transition-colors ${isRedeemed
            ? 'bg-gray-100 border-gray-200 text-gray-500 cursor-default'
            : 'border-[var(--color-text-dark)] text-[var(--color-text-dark)] hover:bg-gray-50'
          }`}
      >
        {isRedeemed ? 'Redeemed' : 'Redeem'}
      </button>
    </div>
  );
}
