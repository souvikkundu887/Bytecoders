import React from 'react';
import { Star, Target, Zap, Flame } from 'lucide-react';

const StatsOverview = ({ userStats }) => {
  const stats = [
    {
      icon: Star,
      value: userStats.totalXP,
      label: 'Total XP',
      gradient: 'from-yellow-500/20 to-orange-500/20',
      borderColor: 'border-yellow-500/50',
      iconColor: 'text-yellow-400',
      textColor: 'text-yellow-200'
    },
    {
      icon: Target,
      value: `${userStats.accuracy}%`,
      label: 'Accuracy',
      gradient: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/50',
      iconColor: 'text-green-400',
      textColor: 'text-green-200'
    },
    {
      icon: Zap,
      value: `${userStats.avgReactionTime}s`,
      label: 'Reaction Time',
      gradient: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/50',
      iconColor: 'text-blue-400',
      textColor: 'text-blue-200'
    },
    {
      icon: Flame,
      value: userStats.currentStreak,
      label: 'Day Streak',
      gradient: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-500/50',
      iconColor: 'text-orange-400',
      textColor: 'text-purple-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div 
            key={index}
            className={`bg-gradient-to-br ${stat.gradient} rounded-xl p-6 border ${stat.borderColor}`}
          >
            <Icon className={stat.iconColor} size={28} />
            <div className="text-4xl font-bold text-white mb-1 mt-2">{stat.value}</div>
            <div className={`text-sm ${stat.textColor}`}>{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsOverview;