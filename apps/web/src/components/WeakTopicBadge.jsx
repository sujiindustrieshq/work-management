
import React from 'react';
import { AlertTriangle } from 'lucide-react';

const PRIORITY_COLORS = {
  'High': 'bg-red-500/10 text-red-500 border-red-500/20',
  'Medium': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  'Low': 'bg-green-500/10 text-green-500 border-green-500/20'
};

const WeakTopicBadge = ({ topicName, subject, priority }) => {
  const colorClass = PRIORITY_COLORS[priority] || PRIORITY_COLORS['Medium'];

  return (
    <div className={`flex items-center justify-between p-3 rounded-lg border ${colorClass} glassmorphic-hover`}>
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-4 h-4" />
        <span className="font-medium text-sm">{topicName}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs opacity-80">{subject}</span>
        <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-background/50">
          {priority}
        </span>
      </div>
    </div>
  );
};

export default WeakTopicBadge;
