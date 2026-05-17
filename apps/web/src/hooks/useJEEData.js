
import { useState, useEffect, useCallback } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';

export const useJEEData = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    roadmap: [],
    progress: [],
    monthlyGoals: [],
    weeklyGoals: [],
    dailyMissions: [],
    weakTopics: [],
    mockTests: []
  });

  const fetchData = useCallback(async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      const [
        roadmap, progress, monthlyGoals, weeklyGoals, dailyMissions, weakTopics, mockTests
      ] = await Promise.all([
        pb.collection('jeeRoadmap').getFullList({ sort: 'monthNumber', $autoCancel: false }),
        pb.collection('jeeProgress').getFullList({ filter: `userId = "${currentUser.id}"`, $autoCancel: false }),
        pb.collection('jeeMonthlyGoals').getFullList({ filter: `userId = "${currentUser.id}"`, $autoCancel: false }),
        pb.collection('jeeWeeklyGoals').getFullList({ filter: `userId = "${currentUser.id}"`, sort: 'monthNumber,weekNumber', $autoCancel: false }),
        pb.collection('jeeDailyMissions').getFullList({ filter: `userId = "${currentUser.id}"`, sort: '-date', $autoCancel: false }),
        pb.collection('jeeWeakTopics').getFullList({ filter: `userId = "${currentUser.id}"`, sort: '-priority', $autoCancel: false }),
        pb.collection('jeeMockTests').getFullList({ filter: `userId = "${currentUser.id}"`, sort: 'mockNumber', $autoCancel: false })
      ]);

      setData({ roadmap, progress, monthlyGoals, weeklyGoals, dailyMissions, weakTopics, mockTests });
    } catch (error) {
      console.error('Error fetching JEE data:', error);
      toast.error('Failed to load JEE data');
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateWeeklyGoal = async (id, completed) => {
    try {
      await pb.collection('jeeWeeklyGoals').update(id, {
        completed,
        completionDate: completed ? new Date().toISOString() : null
      }, { $autoCancel: false });
      fetchData();
    } catch (e) {
      toast.error('Failed to update goal');
    }
  };

  const updateDailyMission = async (id, completed, completedCount) => {
    try {
      await pb.collection('jeeDailyMissions').update(id, {
        completed,
        completedCount,
        completionTime: completed ? Date.now() : null
      }, { $autoCancel: false });
      fetchData();
    } catch (e) {
      toast.error('Failed to update mission');
    }
  };

  const addMockTest = async (testData) => {
    try {
      await pb.collection('jeeMockTests').create({
        ...testData,
        userId: currentUser.id
      }, { $autoCancel: false });
      toast.success('Mock test added successfully!');
      fetchData();
    } catch (e) {
      toast.error('Failed to add mock test');
    }
  };

  return { ...data, loading, updateWeeklyGoal, updateDailyMission, addMockTest, refetch: fetchData };
};
