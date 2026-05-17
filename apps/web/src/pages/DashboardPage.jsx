
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { BookOpen, Code, Terminal, Calendar, Trophy, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import pb from '@/lib/pocketbaseClient';
import ProgressCard from '@/components/ProgressCard.jsx';
import WeakTopicBadge from '@/components/WeakTopicBadge.jsx';

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    jeeProgressAvg: 0,
    codingProgressAvg: 0,
    weakTopics: [],
    upcomingMissions: []
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [jeeProg, codingRoadmap, weakTopics, missions] = await Promise.all([
          pb.collection('jeeProgress').getFullList({ filter: `userId = "${currentUser.id}"`, $autoCancel: false }),
          pb.collection('codingRoadmap').getFullList({ filter: `userId = "${currentUser.id}"`, $autoCancel: false }),
          pb.collection('jeeWeakTopics').getFullList({ filter: `userId = "${currentUser.id}"`, sort: '-priority', limit: 3, $autoCancel: false }),
          pb.collection('jeeDailyMissions').getFullList({ filter: `userId = "${currentUser.id}" && completed = false`, sort: 'date', limit: 3, $autoCancel: false })
        ]);

        const jeeAvg = jeeProg.length > 0 ? Math.round(jeeProg.reduce((a, c) => a + (c.progressPercentage||0), 0) / jeeProg.length) : 0;
        const codingAvg = codingRoadmap.length > 0 ? Math.round(codingRoadmap.reduce((a, c) => a + (c.progressPercentage||0), 0) / codingRoadmap.length) : 0;

        setData({ jeeProgressAvg: jeeAvg, codingProgressAvg: codingAvg, weakTopics, upcomingMissions: missions });
      } catch (error) {
        console.error('Error fetching dashboard summary:', error);
      } finally {
        setLoading(false);
      }
    };

    if (currentUser) fetchDashboardData();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-muted-foreground animate-pulse">Loading your dashboard...</div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Dashboard - Suji OS</title>
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" style={{ letterSpacing: '-0.02em' }}>
              {getGreeting()}, {currentUser?.name?.split(' ')[0] || 'Student'} 🚀
            </h1>
            <p className="text-muted-foreground">Welcome back to your command center.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Link to="/jee" className="block transform transition-transform hover:-translate-y-1 active:scale-[0.98]">
              <div className="glassmorphic rounded-2xl p-6 h-full border border-primary/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity" />
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">IIT/JEE Track</h3>
                <div className="flex items-end justify-between mt-4">
                  <span className="text-sm text-muted-foreground">Overall Mastery</span>
                  <span className="text-3xl font-bold text-primary font-variant-numeric">{data.jeeProgressAvg}%</span>
                </div>
              </div>
            </Link>

            <Link to="/coding" className="block transform transition-transform hover:-translate-y-1 active:scale-[0.98]">
              <div className="glassmorphic rounded-2xl p-6 h-full border border-[hsl(var(--coding))]/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(var(--coding))] rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity" />
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[hsl(var(--coding))]/20 flex items-center justify-center">
                    <Terminal className="w-6 h-6 text-[hsl(var(--coding))]" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-[hsl(var(--coding))] transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Developer Path</h3>
                <div className="flex items-end justify-between mt-4">
                  <span className="text-sm text-muted-foreground">Overall Mastery</span>
                  <span className="text-3xl font-bold text-[hsl(var(--coding))] font-variant-numeric">{data.codingProgressAvg}%</span>
                </div>
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glassmorphic rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-500" /> Focus Areas
              </h3>
              <div className="space-y-3">
                {data.weakTopics.map(topic => (
                  <WeakTopicBadge 
                    key={topic.id}
                    topicName={topic.topicName}
                    subject={topic.subject}
                    priority={topic.priority}
                  />
                ))}
                {data.weakTopics.length === 0 && (
                  <p className="text-sm text-muted-foreground italic text-center py-4">No critical weak areas right now.</p>
                )}
              </div>
            </div>

            <div className="glassmorphic rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" /> Upcoming Missions
              </h3>
              <div className="space-y-3">
                {data.upcomingMissions.map(mission => (
                  <div key={mission.id} className="flex items-center gap-3 p-3 bg-muted/20 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{mission.task}</p>
                      <p className="text-xs text-muted-foreground">{mission.subject}</p>
                    </div>
                  </div>
                ))}
                {data.upcomingMissions.length === 0 && (
                  <p className="text-sm text-muted-foreground italic text-center py-4">All caught up on missions!</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
