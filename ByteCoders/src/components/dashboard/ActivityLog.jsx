import React from 'react';
import { Check, X } from 'lucide-react';
import { activityLog } from '../../data/mockData';

const ActivityLog = () => {
  return (
    <div className="bg-white/10 rounded-xl p-6 border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-6">Activity Log</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-3 px-4 text-gray-400">Time</th>
              <th className="text-left py-3 px-4 text-gray-400">Question</th>
              <th className="text-left py-3 px-4 text-gray-400">Your Answer</th>
              <th className="text-left py-3 px-4 text-gray-400">Correct</th>
              <th className="text-left py-3 px-4 text-gray-400">Time</th>
              <th className="text-left py-3 px-4 text-gray-400">Result</th>
            </tr>
          </thead>
          <tbody>
            {activityLog.map(log => (
              <tr key={log.id} className="border-b border-gray-800 hover:bg-white/5">
                <td className="py-4 px-4 text-gray-400 text-sm">{log.timestamp}</td>
                <td className="py-4 px-4 text-white">{log.question}</td>
                <td className={`py-4 px-4 font-bold ${log.correct ? 'text-green-400' : 'text-red-400'}`}>
                  {log.userAnswer}
                </td>
                <td className="py-4 px-4 text-blue-400 font-bold">{log.correctAnswer}</td>
                <td className="py-4 px-4 text-gray-300">{log.timeSpent}s</td>
                <td className="py-4 px-4">
                  {log.correct ? (
                    <span className="flex items-center gap-1 text-green-400">
                      <Check size={18} />
                      Correct
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-red-400">
                      <X size={18} />
                      Wrong
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLog;