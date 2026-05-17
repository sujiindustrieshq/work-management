
import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const GoalCard = ({ title, completed, onToggle, target, current, subject }) => {
  return (
    <div className="flex items-center justify-between p-4 glassmorphic rounded-xl glassmorphic-hover cursor-pointer" onClick={onToggle}>
      <div className="flex items-center gap-3">
        <button 
          className={`shrink-0 transition-colors ${completed ? 'text-primary' : 'text-muted-foreground hover:text-primary/70'}`}
        >
          {completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
        </button>
        <div>
          <h4 className={`text-sm font-medium transition-colors ${completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
            {title}
          </h4>
          {subject && (
            <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full mt-1 inline-block">
              {subject}
            </span>
          )}
        </div>
      </div>
      
      {target !== undefined && (
        <div className="text-sm font-medium text-muted-foreground font-variant-numeric tabular-nums bg-background/50 px-2 py-1 rounded-md">
          {current || 0} / {target}
        </div>
      )}
    </div>
  );
};

export default GoalCard;
