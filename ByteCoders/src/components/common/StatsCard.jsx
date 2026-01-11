import React from 'react';

const StatsCard = ({ value, label, gradient, borderColor, iconColor }) => {
  return (
    <div className={`bg-gradient-to-br ${gradient} rounded-xl p-6 border ${borderColor}`}>
      <Icon className={iconColor} size={28} />
      <div className="text-4xl font-bold text-white mb-1 mt-2">{value}</div>
      <div className="text-sm" style={{ color: iconColor.replace('text-', '') + '-200' }}>{label}</div>
    </div>
  );
};

export default StatsCard;