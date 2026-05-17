
import React from 'react';
import { BookOpen, FlaskConical, Calculator, Code } from 'lucide-react';

const SUBJECT_COLORS = {
  'Physics': { bg: 'bg-[hsl(var(--physics))]', text: 'text-[hsl(var(--physics))]', light: 'bg-[hsl(var(--physics))]/20', icon: BookOpen },
  'Chemistry': { bg: 'bg-[hsl(var(--chemistry))]', text: 'text-[hsl(var(--chemistry))]', light: 'bg-[hsl(var(--chemistry))]/20', icon: FlaskConical },
  'Math': { bg: 'bg-[hsl(var(--math))]', text: 'text-[hsl(var(--math))]', light: 'bg-[hsl(var(--math))]/20', icon: Calculator },
  'Coding': { bg: 'bg-[hsl(var(--coding))]', text: 'text-[hsl(var(--coding))]', light: 'bg-[hsl(var(--coding))]/20', icon: Code },
  'Default': { bg: 'bg-primary', text: 'text-primary', light: 'bg-primary/20', icon: BookOpen }
};

const ProgressCard = ({ subject, percentage = 0, subtitle }) => {
  const theme = SUBJECT_COLORS[subject] || SUBJECT_COLORS['Default'];
  const Icon = theme.icon;

  return (
    <div className="glassmorphic rounded-2xl p-6 relative overflow-hidden group">
      <div className={`absolute top-0 right-0 w-32 h-32 ${theme.bg} rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity`} />
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${theme.light} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${theme.text}`} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">{subject}</h3>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
        <span className={`text-2xl font-bold ${theme.text} font-variant-numeric tabular-nums`}>
          {percentage}%
        </span>
      </div>

      <div className="w-full bg-muted/40 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-full ${theme.bg} transition-all duration-700 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressCard;
