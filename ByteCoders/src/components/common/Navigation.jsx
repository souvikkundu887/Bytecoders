import React from 'react';
import { Brain, Home, BarChart3, BookOpen, Star, User, LogOut } from 'lucide-react';

const Navigation = ({ currentUser, userStats, currentView, onNavigate, onLogout }) => {
  const navItems = [
    { id: 'hub', label: 'Hub', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'notes', label: 'Notes', icon: BookOpen }
  ];

  return (
    <nav className="bg-black/50 backdrop-blur-lg border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Brain className="text-purple-400" size={32} />
            <span className="text-2xl font-bold text-white">LearnVerse</span>
          </div>
          
          <div className="flex gap-4">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    isActive 
                      ? 'bg-purple-600 text-white' 
                      : 'text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <Icon size={20} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-4 py-2 bg-white/10 rounded-lg border border-white/20">
            <Star className="text-yellow-400" size={20} />
            <span className="text-white font-bold">{userStats.totalXP} XP</span>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg border border-white/20">
            <User className="text-white" size={20} />
            <span className="text-white">{currentUser?.username}</span>
          </div>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg hover:bg-red-500/30"
          >
            <LogOut className="text-red-400" size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;