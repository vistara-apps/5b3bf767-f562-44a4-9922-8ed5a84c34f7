'use client';

import { Heart, Settings, Zap } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Heart,
      title: 'Like-to-Tip Conversion',
      description: 'Turn every like into a micro-tip. Support creators with passive engagement.',
    },
    {
      icon: Settings,
      title: 'Creator-Set Amounts',
      description: 'Creators control their tip amounts and preferred tokens for flexible monetization.',
    },
    {
      icon: Zap,
      title: 'Instant On-Chain Tips',
      description: 'Real-time transaction confirmation with transparent blockchain records.',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <div key={index} className="glass-card p-6 space-y-4">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
            <feature.icon className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
          <p className="text-text-secondary">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
