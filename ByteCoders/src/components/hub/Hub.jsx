import React from 'react';
import Navigation from '../common/Navigation';
import CourseCard from './CourseCard';
import { learningContent } from '../../data/courses';

const Hub = ({ currentUser, userStats, onLogout, onNavigate, currentView, showNotification }) => {
  const handleStartCourse = (courseTitle) => {
    showNotification(`Starting ${courseTitle}`, 'info');
  };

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
          <h1 className="text-4xl font-bold text-white mb-2">Your Learning Universe</h1>
          <p className="text-gray-400">Explore live sessions and interactive challenges</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learningContent.map(content => (
            <CourseCard 
              key={content.id}
              content={content}
              onStart={handleStartCourse}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hub;

