import React from 'react';

const QuickLoginButtons = ({ onQuickLogin }) => {
  return (
    <div className="mt-6 space-y-2">
      <p className="text-center text-gray-400 text-sm mb-2">Quick Demo Login:</p>
      <div className="flex gap-2">
        <button 
          onClick={() => onQuickLogin('nitin')} 
          className="flex-1 py-2 bg-blue-500/30 border border-blue-500/50 text-blue-200 rounded-lg hover:bg-blue-500/40 text-sm"
        >
          Nitin
        </button>
        <button 
          onClick={() => onQuickLogin('rahul')} 
          className="flex-1 py-2 bg-green-500/30 border border-green-500/50 text-green-200 rounded-lg hover:bg-green-500/40 text-sm"
        >
          Rahul
        </button>
        <button 
          onClick={() => onQuickLogin('admin')} 
          className="flex-1 py-2 bg-red-500/30 border border-red-500/50 text-red-200 rounded-lg hover:bg-red-500/40 text-sm"
        >
          Admin
        </button>
      </div>
    </div>
  );
};

export default QuickLoginButtons;