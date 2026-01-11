import { useState } from 'react';

export const useStats = () => {
  const [userStats, setUserStats] = useState({
    totalXP: 2450,
    accuracy: 87,
    avgReactionTime: 8.5,
    currentStreak: 7
  });

  const updateStats = (newStats) => {
    setUserStats(prev => ({ ...prev, ...newStats }));
  };

  return {
    userStats,
    updateStats
  };
};