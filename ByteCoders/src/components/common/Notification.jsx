import React from 'react';

const Notification = ({ message, type }) => {
  const bgColor = type === 'success' 
    ? 'bg-green-500' 
    : type === 'error' 
    ? 'bg-red-500' 
    : 'bg-blue-500';

  return (
    <div className={`fixed top-6 right-6 px-6 py-3 rounded-lg shadow-lg z-50 ${bgColor} text-white`}>
      {message}
    </div>
  );
};

export default Notification;