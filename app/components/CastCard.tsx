'use client';

export function CastCard() {
  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
          <span className="text-white font-semibold text-sm">JD</span>
        </div>
        <div>
          <h3 className="font-medium text-white">@johndoe</h3>
          <p className="text-sm text-text-secondary">2 hours ago</p>
        </div>
      </div>
      
      <div className="pl-13">
        <p className="text-text-primary leading-relaxed">
          Just shipped a new feature for our Base mini app! 🚀 The integration with OnchainKit 
          makes wallet connections so smooth. Building on Base feels like the future of web3 UX.
        </p>
        
        <div className="mt-3 flex items-center space-x-4 text-sm text-text-secondary">
          <span>12 replies</span>
          <span>28 recasts</span>
          <span>156 likes</span>
        </div>
      </div>
    </div>
  );
}
