import type { Task, Priority, Category } from '../types';

export const PRIORITY_XP: Record<Priority, number> = { low: 10, medium: 25, high: 50 };
export const PRIORITY_COINS: Record<Priority, number> = { low: 2, medium: 5, high: 12 };

export const CATEGORY_META: Record<Category, { label: string; color: string; emoji: string }> = {
  work: { label: 'Work', color: '#7C3AED', emoji: '💼' },
  personal: { label: 'Personal', color: '#F97316', emoji: '✨' },
  health: { label: 'Health', color: '#22C55E', emoji: '💪' },
  study: { label: 'Study', color: '#3B82F6', emoji: '📚' },
  home: { label: 'Home', color: '#EC4899', emoji: '🏠' },
};

export function xpForTask(t: Task): number {
  const base = PRIORITY_XP[t.priority];
  const sub = t.subtasks.length * 3;
  return base + sub;
}

export function coinsForTask(t: Task): number {
  return PRIORITY_COINS[t.priority];
}

export function xpToNextLevel(level: number): number {
  return Math.round(100 * Math.pow(1.25, level - 1));
}

export function levelFromXp(totalXp: number): { level: number; xp: number; xpToNext: number } {
  let level = 1;
  let remaining = totalXp;
  let needed = xpToNextLevel(level);
  while (remaining >= needed && level < 99) {
    remaining -= needed;
    level += 1;
    needed = xpToNextLevel(level);
  }
  return { level, xp: remaining, xpToNext: needed };
}

export const ACHIEVEMENTS = [
  { id: 'first_task', name: 'First Step', description: 'Complete your first task', icon: '🎯' },
  { id: 'streak_3', name: 'On Fire', description: 'Reach a 3-day streak', icon: '🔥' },
  { id: 'streak_7', name: 'Week Warrior', description: 'Reach a 7-day streak', icon: '⚡' },
  { id: 'level_5', name: 'Rising Star', description: 'Reach level 5', icon: '⭐' },
  { id: 'level_10', name: 'Champion', description: 'Reach level 10', icon: '🏆' },
  { id: 'tasks_10', name: 'Getting Things Done', description: 'Complete 10 tasks', icon: '✅' },
  { id: 'tasks_50', name: 'Productivity Machine', description: 'Complete 50 tasks', icon: '🤖' },
  { id: 'coins_100', name: 'Coin Collector', description: 'Earn 100 coins', icon: '💰' },
];

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
