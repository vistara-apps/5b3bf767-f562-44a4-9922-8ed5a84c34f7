'use client';

import { ConnectWallet } from '@coinbase/onchainkit/wallet';

export function Header() {
  return (
    <header className="border-b border-white/10 bg-bg/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <span className="text-black font-bold text-sm">LL</span>
          </div>
          <span className="font-semibold text-white">LikeLoot</span>
        </div>
        
        <ConnectWallet className="btn-primary" />
      </div>
    </header>
  );
}
