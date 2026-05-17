
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.jsx";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion.jsx";
import { PlusCircle, Target, TrendingUp } from 'lucide-react';
import { useJEEData } from '@/hooks/useJEEData.js';
import ProgressCard from '@/components/ProgressCard.jsx';
import GoalCard from '@/components/GoalCard.jsx';
import WeakTopicBadge from '@/components/WeakTopicBadge.jsx';
import MockAnalysisChart from '@/components/MockAnalysisChart.jsx';

const JEEPage = () => {
  const { 
    roadmap, progress, weeklyGoals, dailyMissions, weakTopics, mockTests, 
    loading, updateWeeklyGoal, updateDailyMission, addMockTest 
  } = useJEEData();

  const [mockForm, setMockForm] = useState({
    mockNumber: '', date: '', physicsScore: '', chemistryScore: '', mathScore: '', 
    percentile: '', sillyMistakes: '', conceptMistakes: '', timeManagementIssues: ''
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-muted-foreground animate-pulse">Loading JEE Dashboard...</div>
      </div>
    );
  }

  const getSubjectProgress = (subject) => {
    const rec = progress.find(p => p.subject === subject);
    return rec ? rec.progressPercentage : 0;
  };

  const handleMockSubmit = (e) => {
    e.preventDefault();
    const totalScore = Number(mockForm.physicsScore) + Number(mockForm.chemistryScore) + Number(mockForm.mathScore);
    addMockTest({
      ...mockForm,
      totalScore,
      mockNumber: Number(mockForm.mockNumber),
      physicsScore: Number(mockForm.physicsScore),
      chemistryScore: Number(mockForm.chemistryScore),
      mathScore: Number(mockForm.mathScore),
      percentile: Number(mockForm.percentile),
      sillyMistakes: Number(mockForm.sillyMistakes),
      conceptMistakes: Number(mockForm.conceptMistakes),
      timeManagementIssues: Number(mockForm.timeManagementIssues)
    });
    setMockForm({ mockNumber: '', date: '', physicsScore: '', chemistryScore: '', mathScore: '', percentile: '', sillyMistakes: '', conceptMistakes: '', timeManagementIssues: '' });
  };

  return (
    <>
      <Helmet>
        <title>IIT/JEE Preparation - Suji OS</title>
      </Helmet>

      <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">IIT/JEE Command Center</h1>
            <p className="text-muted-foreground">Track your progress, smash your goals, and analyze your mocks.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <ProgressCard subject="Physics" percentage={getSubjectProgress('Physics')} subtitle="Target: 80%" />
            <ProgressCard subject="Chemistry" percentage={getSubjectProgress('Chemistry')} subtitle="Target: 85%" />
            <ProgressCard subject="Math" percentage={getSubjectProgress('Math')} subtitle="Target: 75%" />
          </div>

          <Tabs defaultValue="roadmap" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 bg-muted/50 mb-8 p-1">
              <TabsTrigger value="roadmap">Roadmap & Goals</TabsTrigger>
              <TabsTrigger value="daily">Daily & Weak Areas</TabsTrigger>
              <TabsTrigger value="mocks">Mock Test Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="roadmap" className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Target className="w-6 h-6 text-primary" /> 
                  12-Month Master Plan
                </h2>
                <div className="glassmorphic rounded-2xl p-2">
                  <Accordion type="single" collapsible className="w-full">
                    {roadmap.map((month) => (
                      <AccordionItem key={month.id} value={`month-${month.monthNumber}`}>
                        <AccordionTrigger className="px-4 hover:bg-muted/30 rounded-lg transition-colors">
                          <div className="flex items-center gap-4">
                            <span className="text-muted-foreground font-mono w-6">{month.monthNumber}.</span>
                            <span className="font-semibold text-foreground">{month.monthName}</span>
                            <span className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full hidden sm:block">
                              {month.theme}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-14 py-4 text-muted-foreground leading-relaxed">
                          {month.description || 'Focus on fundamental concepts and regular practice.'}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Weekly Targets</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {weeklyGoals.map(goal => (
                    <GoalCard 
                      key={goal.id} 
                      title={goal.goal} 
                      subject={goal.subject}
                      completed={goal.completed} 
                      onToggle={() => updateWeeklyGoal(goal.id, !goal.completed)} 
                    />
                  ))}
                  {weeklyGoals.length === 0 && (
                    <p className="text-muted-foreground col-span-2">No weekly goals set yet.</p>
                  )}
                </div>
              </section>
            </TabsContent>

            <TabsContent value="daily" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-2xl font-bold mb-4">Today's Missions</h2>
                  <div className="space-y-3">
                    {dailyMissions.filter(m => {
                      const today = new Date().toISOString().split('T')[0];
                      return m.date.startsWith(today);
                    }).map(mission => (
                      <GoalCard 
                        key={mission.id}
                        title={mission.task}
                        subject={mission.subject}
                        completed={mission.completed}
                        target={mission.targetCount}
                        current={mission.completedCount}
                        onToggle={() => updateDailyMission(mission.id, !mission.completed, mission.completed ? 0 : mission.targetCount)}
                      />
                    ))}
                    {dailyMissions.length === 0 && (
                      <div className="p-6 glassmorphic rounded-xl text-center text-muted-foreground">
                        All clear for today! Rest or revise.
                      </div>
                    )}
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4">Weak Topics Tracker</h2>
                  <div className="space-y-3">
                    {weakTopics.map(topic => (
                      <WeakTopicBadge 
                        key={topic.id}
                        topicName={topic.topicName}
                        subject={topic.subject}
                        priority={topic.priority}
                      />
                    ))}
                    {weakTopics.length === 0 && (
                      <div className="p-6 glassmorphic rounded-xl text-center text-muted-foreground">
                        No weak topics identified yet. Keep practicing!
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </TabsContent>

            <TabsContent value="mocks" className="space-y-8">
              <section>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-secondary" />
                    Performance Analytics
                  </h2>
                </div>
                
                <MockAnalysisChart mockTests={mockTests} />
              </section>

              <section className="glassmorphic rounded-2xl p-6 mt-8">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-primary" />
                  Log New Mock Test
                </h3>
                <form onSubmit={handleMockSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <input type="number" placeholder="Mock Number" required value={mockForm.mockNumber} onChange={e => setMockForm({...mockForm, mockNumber: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary" />
                  <input type="date" required value={mockForm.date} onChange={e => setMockForm({...mockForm, date: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary" />
                  <input type="number" placeholder="Physics Score" required value={mockForm.physicsScore} onChange={e => setMockForm({...mockForm, physicsScore: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary" />
                  <input type="number" placeholder="Chemistry Score" required value={mockForm.chemistryScore} onChange={e => setMockForm({...mockForm, chemistryScore: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary" />
                  <input type="number" placeholder="Math Score" required value={mockForm.mathScore} onChange={e => setMockForm({...mockForm, mathScore: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary" />
                  <input type="number" placeholder="Percentile" step="0.01" required value={mockForm.percentile} onChange={e => setMockForm({...mockForm, percentile: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary" />
                  <input type="number" placeholder="Silly Mistake Count" value={mockForm.sillyMistakes} onChange={e => setMockForm({...mockForm, sillyMistakes: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary" />
                  <input type="number" placeholder="Concept Mistake Count" value={mockForm.conceptMistakes} onChange={e => setMockForm({...mockForm, conceptMistakes: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary" />
                  <div className="sm:col-span-2 md:col-span-3 lg:col-span-4 flex gap-4">
                    <input type="number" placeholder="Time Mgmt Issues" value={mockForm.timeManagementIssues} onChange={e => setMockForm({...mockForm, timeManagementIssues: e.target.value})} className="bg-background/50 border border-border/40 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary flex-1" />
                    <button type="submit" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors active:scale-95 whitespace-nowrap">
                      Save Test
                    </button>
                  </div>
                </form>
              </section>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default JEEPage;
