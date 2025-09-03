'use client';

import { useState } from 'react';
import { Heart, TrendingUp, Gift } from 'lucide-react';
import { CastCard } from './CastCard';
import { TipButton } from './TipButton';
import { TransactionStatus } from './TransactionStatus';

export function FrameDemo() {
  const [tipState, setTipState] = useState<'default' | 'processing' | 'success'>('default');

  const handleTip = async () => {
    setTipState('processing');
    
    // Simulate transaction processing
    setTimeout(() => {
      setTipState('success');
      setTimeout(() => setTipState('default'), 3000);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass-card p-8 space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-white mb-2">Frame Preview</h2>
          <p className="text-text-secondary">See how LikeLoot works in a Farcaster cast</p>
        </div>
        
        <div className="bg-bg/50 rounded-lg p-6 border border-white/5">
          <CastCard />
          
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-surface/50 rounded-md border border-white/10">
              <div className="flex items-center space-x-3">
                <Heart className="w-5 h-5 text-pink-400" />
                <span className="text-text-secondary">Tip: 0.01 ETH</span>
              </div>
              <Gift className="w-5 h-5 text-accent" />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <TipButton 
                variant={tipState} 
                onClick={handleTip}
                disabled={tipState !== 'default'}
              />
              <button className="btn btn-surface flex items-center justify-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span>Stats</span>
              </button>
            </div>
            
            {tipState !== 'default' && (
              <TransactionStatus variant={tipState} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
