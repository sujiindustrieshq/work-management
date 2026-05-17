
import React, { useState } from 'react';
import { ChevronRight, ChevronDown, CheckCircle2, Circle } from 'lucide-react';
import { Slider } from "@/components/ui/slider.jsx";

const SkillTreeNode = ({ skill, projects, onUpdateProgress, onUpdateNotes }) => {
  const [expanded, setExpanded] = useState(false);
  const [notes, setNotes] = useState(skill.notes || '');
  const [progress, setProgress] = useState([skill.progressPercentage || 0]);

  const handleSaveNotes = () => {
    onUpdateNotes(skill.id, notes);
  };

  const handleProgressChange = (val) => {
    setProgress(val);
  };

  const handleProgressCommit = (val) => {
    const status = val[0] === 100 ? 'Completed' : val[0] > 0 ? 'In Progress' : 'Not Started';
    onUpdateProgress(skill.id, val[0], status);
  };

  const statusColors = {
    'Completed': 'bg-green-500/20 text-green-500',
    'In Progress': 'bg-primary/20 text-primary',
    'Not Started': 'bg-muted text-muted-foreground'
  };

  return (
    <div className="glassmorphic rounded-xl overflow-hidden mb-4 transition-all">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          {expanded ? <ChevronDown className="w-5 h-5 text-muted-foreground" /> : <ChevronRight className="w-5 h-5 text-muted-foreground" />}
          <h3 className="font-semibold text-foreground text-lg">{skill.skillName}</h3>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[skill.status || 'Not Started']}`}>
            {skill.status || 'Not Started'}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-foreground font-variant-numeric w-12 text-right">{progress[0]}%</span>
        </div>
      </div>

      {expanded && (
        <div className="p-4 border-t border-border/40 bg-black/20 space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-muted-foreground">Progress</label>
              <button 
                onClick={() => handleProgressCommit([100])}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                <CheckCircle2 className="w-3 h-3" /> Mark Complete
              </button>
            </div>
            <Slider 
              value={progress} 
              onValueChange={handleProgressChange}
              onValueCommit={handleProgressCommit}
              max={100} 
              step={5} 
              className="py-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground block mb-2">Notes & Objectives</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={handleSaveNotes}
              className="w-full h-24 bg-background/50 border border-border/40 rounded-lg p-3 text-sm text-foreground focus:ring-1 focus:ring-primary focus:outline-none resize-none"
              placeholder="What to learn next..."
            />
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground block mb-2">Linked Projects</label>
            <div className="space-y-2">
              {projects.length > 0 ? projects.map(proj => (
                <div key={proj.id} className="text-sm px-3 py-2 bg-muted/30 rounded border border-border/20">
                  <span className="font-medium text-foreground">{proj.projectName}</span>
                  {proj.description && <span className="text-muted-foreground ml-2">- {proj.description}</span>}
                </div>
              )) : (
                <div className="text-sm text-muted-foreground italic">No projects linked yet.</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillTreeNode;
