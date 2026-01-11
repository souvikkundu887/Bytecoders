import React from 'react';
import { Play, Clock, Users } from 'lucide-react';

const CourseCard = ({ content, onStart }) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden hover:border-purple-500/50 transition-all cursor-pointer group">
      <div className="relative h-48 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
        <span className="text-8xl">{content.thumbnail}</span>
        
        {content.type === 'live' && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1 animate-pulse">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            LIVE
          </div>
        )}
        
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Play className="text-white" size={64} />
        </div>
      </div>
      
      <div className="p-6">
        <span className="px-2 py-1 bg-purple-500/30 text-purple-300 text-xs rounded-full">
          {content.category}
        </span>
        <h3 className="text-xl font-bold text-white mt-2 mb-2">{content.title}</h3>
        <p className="text-gray-400 text-sm mb-4">by {content.instructor}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {content.duration}
            </span>
            {content.type === 'live' ? (
              <span className="flex items-center gap-1">
                <Users size={16} />
                {content.viewers}
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Play size={16} />
                {content.views}
              </span>
            )}
          </div>
          
          <button 
            onClick={() => onStart(content.title)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
          >
            Start
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;