import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import { performanceData, skillData } from '../../data/mockData';

const PerformanceCharts = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white/10 rounded-xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-6">XP Growth</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="session" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
            <Line type="monotone" dataKey="xp" stroke="#8B5CF6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="bg-white/10 rounded-xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-6">Skills</h2>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={skillData}>
            <PolarGrid stroke="#374151" />
            <PolarAngleAxis dataKey="skill" stroke="#9CA3AF" />
            <Radar dataKey="score" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceCharts;