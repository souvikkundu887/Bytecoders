import React, { useEffect } from 'react';
import Navigation from '../common/Navigation';
import StatsOverview from './StatsOverview';
import PerformanceCharts from './PerformanceCharts';
import BadgeGallery from './BadgeGallery';
import ActivityLog from './ActivityLog';

const Dashboard = ({ currentUser, userStats, onLogout, onNavigate, currentView, showNotification, updateStats }) => {
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.98) {
        updateStats({ totalXP: userStats.totalXP + 50 });
        showNotification('+50 XP earned', 'success');
      }
    }, 5000);
    
    return () => clearInterval(interval);
  }, [userStats.totalXP,]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation 
        currentUser={currentUser}
        userStats={userStats}
        currentView={currentView}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Performance Dashboard</h1>
          <p className="text-gray-400">Your learning journey visualized</p>
        </div>

        <StatsOverview userStats={userStats} />
        <PerformanceCharts />
        <BadgeGallery />
        <ActivityLog />
      </div>
    </div>
  );
};

export default Dashboard;