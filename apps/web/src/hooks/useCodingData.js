
import { useState, useEffect, useCallback } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';

export const useCodingData = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    roadmap: [],
    projects: [],
    dailyTasks: []
  });

  const fetchData = useCallback(async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      const [roadmap, projects, dailyTasks] = await Promise.all([
        pb.collection('codingRoadmap').getFullList({ filter: `userId = "${currentUser.id}"`, sort: 'skillName', $autoCancel: false }),
        pb.collection('codingProjects').getFullList({ filter: `userId = "${currentUser.id}"`, sort: '-created', $autoCancel: false }),
        pb.collection('codingDailyTasks').getFullList({ filter: `userId = "${currentUser.id}"`, sort: '-date', $autoCancel: false })
      ]);

      setData({ roadmap, projects, dailyTasks });
    } catch (error) {
      console.error('Error fetching Coding data:', error);
      toast.error('Failed to load Coding data');
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateSkillProgress = async (id, progressPercentage, status) => {
    try {
      await pb.collection('codingRoadmap').update(id, {
        progressPercentage,
        status
      }, { $autoCancel: false });
      fetchData();
    } catch (e) {
      toast.error('Failed to update progress');
    }
  };

  const updateNotes = async (id, notes) => {
    try {
      await pb.collection('codingRoadmap').update(id, { notes }, { $autoCancel: false });
      toast.success('Notes saved');
      fetchData();
    } catch (e) {
      toast.error('Failed to save notes');
    }
  };

  const addProject = async (projectData) => {
    try {
      await pb.collection('codingProjects').create({
        ...projectData,
        userId: currentUser.id
      }, { $autoCancel: false });
      toast.success('Project added!');
      fetchData();
    } catch (e) {
      toast.error('Failed to add project');
    }
  };

  const updateTask = async (id, completed) => {
    try {
      await pb.collection('codingDailyTasks').update(id, {
        completed,
        completionTime: completed ? Date.now() : null
      }, { $autoCancel: false });
      fetchData();
    } catch (e) {
      toast.error('Failed to update task');
    }
  };

  return { ...data, loading, updateSkillProgress, updateNotes, addProject, updateTask, refetch: fetchData };
};
