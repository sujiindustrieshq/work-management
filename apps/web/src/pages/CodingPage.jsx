
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Code, Terminal, PlusCircle, CheckCircle2, Circle } from 'lucide-react';
import { useCodingData } from '@/hooks/useCodingData.js';
import SkillTreeNode from '@/components/SkillTreeNode.jsx';
import ProgressCard from '@/components/ProgressCard.jsx';

const CodingPage = () => {
  const { 
    roadmap, projects, dailyTasks, loading, 
    updateSkillProgress, updateNotes, addProject, updateTask 
  } = useCodingData();

  const [projectForm, setProjectForm] = useState({ skillName: '', projectName: '', description: '' });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-muted-foreground animate-pulse">Loading Dev Environment...</div>
      </div>
    );
  }

  const overallProgress = roadmap.length > 0 
    ? Math.round(roadmap.reduce((acc, curr) => acc + (curr.progressPercentage || 0), 0) / roadmap.length)
    : 0;

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    addProject(projectForm);
    setProjectForm({ skillName: '', projectName: '', description: '' });
  };

  return (
    <>
      <Helmet>
        <title>Coding Developer Path - Suji OS</title>
      </Helmet>

      <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
                <Terminal className="w-8 h-8 text-coding" /> Developer Path
              </h1>
              <p className="text-muted-foreground">Master modern development stack with guided roadmaps.</p>
            </div>
            <div className="w-full md:w-64">
              <ProgressCard subject="Coding" percentage={overallProgress} subtitle="Overall Mastery" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Code className="w-6 h-6 text-primary" /> 
                  Skill Tree
                </h2>
                <div>
                  {roadmap.map(skill => (
                    <SkillTreeNode 
                      key={skill.id}
                      skill={skill}
                      projects={projects.filter(p => p.skillName === skill.skillName)}
                      onUpdateProgress={updateSkillProgress}
                      onUpdateNotes={updateNotes}
                    />
                  ))}
                  {roadmap.length === 0 && (
                    <div className="p-8 glassmorphic rounded-2xl text-center text-muted-foreground">
                      No skills found in roadmap. Add skills in database to see them here.
                    </div>
                  )}
                </div>
              </section>

              <section className="glassmorphic rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-primary" />
                  Log New Project
                </h3>
                <form onSubmit={handleProjectSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input 
                      type="text" placeholder="Related Skill (e.g. React)" required 
                      value={projectForm.skillName} onChange={e => setProjectForm({...projectForm, skillName: e.target.value})} 
                      className="bg-background/50 border border-border/40 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground" 
                    />
                    <input 
                      type="text" placeholder="Project Name" required 
                      value={projectForm.projectName} onChange={e => setProjectForm({...projectForm, projectName: e.target.value})} 
                      className="bg-background/50 border border-border/40 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground" 
                    />
                  </div>
                  <input 
                    type="text" placeholder="Short Description" required 
                    value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} 
                    className="bg-background/50 border border-border/40 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground w-full" 
                  />
                  <button type="submit" className="self-end bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors active:scale-95">
                    Save Project
                  </button>
                </form>
              </section>
            </div>

            <div className="space-y-8">
              <section className="glassmorphic rounded-2xl p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-4">Today's Tasks</h2>
                <div className="space-y-3">
                  {dailyTasks.filter(t => {
                    const today = new Date().toISOString().split('T')[0];
                    return t.date.startsWith(today);
                  }).map(task => (
                    <div key={task.id} className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg cursor-pointer hover:bg-muted/40 transition-colors" onClick={() => updateTask(task.id, !task.completed)}>
                      <button className={`shrink-0 mt-0.5 ${task.completed ? 'text-primary' : 'text-muted-foreground'}`}>
                        {task.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                      </button>
                      <div>
                        <h4 className={`text-sm font-medium ${task.completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>{task.task}</h4>
                        <span className="text-xs text-muted-foreground">{task.skillName}</span>
                      </div>
                    </div>
                  ))}
                  {dailyTasks.length === 0 && (
                    <div className="text-sm text-muted-foreground italic text-center py-4">No tasks assigned for today.</div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CodingPage;
