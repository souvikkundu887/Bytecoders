import React from 'react';
import { badges } from '../../data/badges';

const BadgeGallery = () => {
  return (
    <div className="bg-white/10 rounded-xl p-6 border border-white/20 mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">Achievement Cabinet</h2>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
        {badges.map(badge => (
          <div 
            key={badge.id}
            className={`p-4 rounded-xl border text-center ${
              badge.unlocked 
                ? 'bg-purple-500/20 border-purple-500' 
                : 'bg-gray-800/50 border-gray-700'
            }`}
          >
            <div className={`text-4xl mb-2 ${!badge.unlocked && 'grayscale opacity-40'}`}>
              {badge.icon}
            </div>
            <div className={`text-xs font-bold ${badge.unlocked ? 'text-white' : 'text-gray-500'}`}>
              {badge.name}
            </div>
            {!badge.unlocked && badge.progress && (
              <div className="text-xs text-gray-400 mt-1">
                {badge.progress}/{badge.required}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BadgeGallery;