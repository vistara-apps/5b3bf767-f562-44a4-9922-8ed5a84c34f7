'use client';

interface CreatorInfoProps {
  username: string;
  displayName: string;
  profilePictureUrl?: string;
  tipAmount: string;
  tipToken: string;
}

export function CreatorInfo({ 
  username, 
  displayName, 
  profilePictureUrl, 
  tipAmount, 
  tipToken 
}: CreatorInfoProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-surface/50 rounded-md border border-white/10">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center overflow-hidden">
          {profilePictureUrl ? (
            <img src={profilePictureUrl} alt={displayName} className="w-full h-full object-cover" />
          ) : (
            <span className="text-white font-semibold text-xs">
              {displayName.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div>
          <p className="font-medium text-white text-sm">{displayName}</p>
          <p className="text-xs text-text-secondary">@{username}</p>
        </div>
      </div>
      
      <div className="text-right">
        <p className="text-sm font-medium text-accent">{tipAmount} {tipToken}</p>
        <p className="text-xs text-text-secondary">per like</p>
      </div>
    </div>
  );
}
