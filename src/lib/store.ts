import { useState, useEffect, useCallback } from 'react';
import type { Task, Profile } from '../types';
import { levelFromXp, xpToNextLevel, uid, xpForTask as calcXp, coinsForTask as calcCoins } from './gamification';

const TASKS_KEY = 'tq_tasks';
const PROFILE_KEY = 'tq_profile';

function loadTasks(): Task[] {
  try { return JSON.parse(localStorage.getItem(TASKS_KEY) || '[]'); } catch { return []; }
}
function loadProfile(): Profile {
  try {
    const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
    if (p) return p;
  } catch {}
  return { name: 'Hero', level: 1, xp: 0, xpToNext: 100, coins: 0, gems: 0, streak: 0, tasksCompleted: 0, achievements: [] };
}

function totalXpFromProfile(p: Profile): number {
  let total = p.xp;
  for (let l = 1; l < p.level; l++) total += xpToNextLevel(l);
  return total;
}

export function useStore() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [profile, setProfile] = useState<Profile>(loadProfile);

  useEffect(() => { localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); }, [profile]);

  const addTask = useCallback((t: Omit<Task, 'id' | 'createdAt' | 'completed' | 'completedAt'>) => {
    const base = { ...t, id: uid(), createdAt: Date.now(), completed: false };
    const task: Task = { ...base, xp: calcXp(base as Task), coins: calcCoins(base as Task) };
    setTasks(prev => [task, ...prev]);
    return task;
  }, []);

  const updateTask = useCallback((id: string, patch: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleSubtask = useCallback((taskId: string, subId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? {
      ...t, subtasks: t.subtasks.map(s => s.id === subId ? { ...s, done: !s.done } : s)
    } : t));
  }, []);

  const completeTask = useCallback((id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task || task.completed) return null;
    const xp = calcXp(task);
    const coins = calcCoins(task);
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: true, completedAt: Date.now() } : t));
    let result: { xp: number; coins: number; leveledUp: boolean; newLevel: number; newAchievements: string[] } = { xp, coins, leveledUp: false, newLevel: profile.level, newAchievements: [] };
    setProfile(prev => {
      const total = totalXpFromProfile(prev) + xp;
      const { level, xp: rem, xpToNext } = levelFromXp(total);
      const leveledUp = level > prev.level;
      result.leveledUp = leveledUp;
      result.newLevel = level;
      const today = new Date().toDateString();
      let streak = prev.streak;
      if (prev.lastActiveDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (prev.lastActiveDate === yesterday || !prev.lastActiveDate) streak = prev.lastActiveDate ? streak + 1 : 1;
        else streak = 1;
      }
      const next = {
        ...prev,
        level,
        xp: rem,
        xpToNext,
        coins: prev.coins + coins,
        gems: prev.gems + (level > prev.level ? 1 : 0),
        streak,
        lastActiveDate: today,
        tasksCompleted: prev.tasksCompleted + 1,
        achievements: [...prev.achievements],
      };
      const before = new Set(prev.achievements);
      const unlocked = new Set(next.achievements);
      const check = (id: string, cond: boolean) => { if (cond && !unlocked.has(id)) { unlocked.add(id); next.achievements.push(id); } };
      const totalTasks = next.tasksCompleted;
      check('first_task', totalTasks >= 1);
      check('tasks_10', totalTasks >= 10);
      check('tasks_50', totalTasks >= 50);
      check('streak_3', next.streak >= 3);
      check('streak_7', next.streak >= 7);
      check('level_5', next.level >= 5);
      check('level_10', next.level >= 10);
      check('coins_100', next.coins >= 100);
      result.newAchievements = next.achievements.filter(a => !before.has(a));
      return next;
    });
    return result;
  }, [tasks, profile]);

  const resetAll = useCallback(() => {
    setTasks([]);
    setProfile({ name: 'Hero', level: 1, xp: 0, xpToNext: 100, coins: 0, gems: 0, streak: 0, tasksCompleted: 0, achievements: [] });
  }, []);

  return { tasks, profile, addTask, updateTask, deleteTask, toggleSubtask, completeTask, setProfile, resetAll };
}
