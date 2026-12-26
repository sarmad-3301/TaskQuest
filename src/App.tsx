import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ListTodo, BarChart3, Sparkles } from 'lucide-react';
import { useStore } from './lib/store';
import GameButton from './components/GameButton';
import TaskCard from './components/TaskCard';
import XpBar from './components/XpBar';
import LevelBadge from './components/LevelBadge';
import StreakBadge from './components/StreakBadge';
import CoinCounter from './components/CoinCounter';
import GemCounter from './components/GemCounter';
import AddTaskModal from './components/AddTaskModal';
import RewardPopup from './components/RewardPopup';
import ConfettiView from './components/ConfettiView';
import StatsScreen from './screens/StatsScreen';
import { ACHIEVEMENTS } from './lib/gamification';


export default function App() {
  const store = useStore();
  const { tasks, profile } = store;
  const [view, setView] = useState<'tasks' | 'stats'>('tasks');
  const [modalOpen, setModalOpen] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [reward, setReward] = useState<{ title: string; subtitle?: string; rewards: { label: string; value: string; emoji: string }[] } | null>(null);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const activeTasks = useMemo(() => tasks.filter(t => !t.completed), [tasks]);
  const doneTasks = useMemo(() => tasks.filter(t => t.completed), [tasks]);

  const handleComplete = (id: string) => {
    const res = store.completeTask(id);
    if (!res) return;
    const rewards: { label: string; value: string; emoji: string }[] = [
      { label: 'XP Earned', value: `+${res.xp}`, emoji: '⭐' },
      { label: 'Coins', value: `+${res.coins}`, emoji: '🪙' },
    ];
    let title = 'Quest Complete!';
    let subtitle = 'Nice work, hero.';
    if (res.leveledUp) {
      title = `Level Up! → ${res.newLevel}`;
      subtitle = 'You reached a new level!';
      rewards.push({ label: 'Level', value: `${res.newLevel}`, emoji: '🏆' });
      setConfettiTrigger(n => n + 1);
    }
    if (res.newAchievements.length) {
      const a = ACHIEVEMENTS.find(x => x.id === res.newAchievements[0]);
      if (a) {
        title = `Achievement Unlocked!`;
        subtitle = a.name;
        rewards.push({ label: 'Trophy', value: a.icon, emoji: a.icon });
      }
      setConfettiTrigger(n => n + 1);
    }
    setReward({ title, subtitle, rewards });
  };

  return (
    <div className="min-h-screen text-neutral-100">
      <ConfettiView trigger={confettiTrigger} />

      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-neutral-900/70 border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="w-9 h-9 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-bevel"
              >
                <Sparkles className="w-5 h-5 text-white" />
              </motion.div>
              <div>
                <h1 className="font-display text-lg font-extrabold leading-none">TaskQuest</h1>
                <p className="text-[10px] text-neutral-400 font-semibold">Level up your productivity</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CoinCounter value={profile.coins} />
              <GemCounter value={profile.gems} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <LevelBadge level={profile.level} size="sm" />
            <div className="flex-1">
              <XpBar value={profile.xp} max={profile.xpToNext} />
            </div>
            <StreakBadge streak={profile.streak} />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl mx-auto px-4 py-5 pb-28">
        <AnimatePresence mode="wait">
          {view === 'tasks' ? (
            <motion.div key="tasks" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
              {/* Active tasks */}
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-xl font-extrabold">Active Quests</h2>
                <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-white/10 text-neutral-300">{activeTasks.length} open</span>
              </div>

              {activeTasks.length === 0 && doneTasks.length === 0 ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl bg-neutral-800/60 border border-white/10 p-8 text-center shadow-soft">
                  <div className="text-5xl mb-3">🗺️</div>
                  <h3 className="font-display text-xl font-extrabold text-white">No quests yet</h3>
                  <p className="text-neutral-400 text-sm mt-1">Tap the button below to start your adventure.</p>
                  <div className="mt-4">
                    <GameButton variant="primary" onClick={() => setModalOpen(true)}>Create First Quest</GameButton>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {activeTasks.map(t => (
                      <TaskCard
                        key={t.id}
                        task={t}
                        onComplete={() => handleComplete(t.id)}
                        onDelete={() => store.deleteTask(t.id)}
                        onToggleSubtask={(sid) => store.toggleSubtask(t.id, sid)}
                        expanded={expanded.has(t.id)}
                        onToggleExpand={() => setExpanded(prev => {
                          const n = new Set(prev); if (n.has(t.id)) n.delete(t.id); else n.add(t.id); return n;
                        })}
                      />
                    ))}
                  </AnimatePresence>
                  {activeTasks.length === 0 && doneTasks.length > 0 && (
                    <div className="text-center py-6 text-neutral-400 text-sm">All quests complete! 🎉</div>
                  )}
                </div>
              )}

              {doneTasks.length > 0 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-display text-xl font-extrabold text-neutral-300">Completed</h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-white/5 text-neutral-400">{doneTasks.length}</span>
                  </div>
                  <div className="space-y-3">
                    <AnimatePresence>
                      {doneTasks.map(t => (
                        <TaskCard
                          key={t.id}
                          task={t}
                          onComplete={() => {}}
                          onDelete={() => store.deleteTask(t.id)}
                          onToggleSubtask={() => {}}
                          expanded={false}
                          onToggleExpand={() => {}}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div key="stats" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
              <StatsScreen profile={profile} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setModalOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-30 w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-bevel flex items-center justify-center text-white"
      >
        <Plus className="w-7 h-7" strokeWidth={3} />
      </motion.button>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 inset-x-0 z-30 backdrop-blur-xl bg-neutral-900/80 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 py-2 flex items-center justify-around">
          {[
            { id: 'tasks', label: 'Quests', icon: ListTodo },
            { id: 'stats', label: 'Stats', icon: BarChart3 },
          ].map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setView(id as any)}
              className={`flex flex-col items-center gap-0.5 px-6 py-1.5 rounded-2xl transition ${view === id ? 'text-violet-400' : 'text-neutral-400'}`}>
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold">{label}</span>
            </button>
          ))}
        </div>
      </nav>

      <AddTaskModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={(t) => store.addTask(t)} />
      <RewardPopup
        open={!!reward}
        title={reward?.title || ''}
        subtitle={reward?.subtitle}
        rewards={reward?.rewards || []}
        onClose={() => setReward(null)}
      />
    </div>
  );
}
