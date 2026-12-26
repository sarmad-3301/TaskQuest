import { motion } from 'framer-motion';
import LevelBadge from '../components/LevelBadge';
import ProgressRing from '../components/ProgressRing';
import { ACHIEVEMENTS } from '../lib/gamification';
import type { Profile } from '../types';

interface Props { profile: Profile; }

export default function StatsScreen({ profile }: Props) {
  const unlocked = new Set(profile.achievements);
  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-violet-600/30 to-indigo-700/30 border border-white/10 p-5 shadow-soft">
        <div className="flex items-center gap-4">
          <LevelBadge level={profile.level} size="lg" />
          <div className="flex-1">
            <h2 className="font-display text-2xl font-extrabold text-white">{profile.name}</h2>
            <p className="text-neutral-300 text-sm">Level {profile.level} Adventurer</p>
            <div className="mt-2">
              <div className="flex justify-between text-xs text-neutral-400 mb-1">
                <span>XP</span><span>{profile.xp} / {profile.xpToNext}</span>
              </div>
              <div className="h-3 rounded-full bg-neutral-800 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(profile.xp / profile.xpToNext) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Tasks Done', value: profile.tasksCompleted, emoji: '✅', color: '#22C55E' },
          { label: 'Streak', value: profile.streak, emoji: '🔥', color: '#F97316' },
          { label: 'Coins', value: profile.coins, emoji: '🪙', color: '#FACC15' },
          { label: 'Gems', value: profile.gems, emoji: '💎', color: '#3B82F6' },
        ].map(s => (
          <div key={s.label} className="rounded-2xl bg-neutral-800/70 border border-white/10 p-3 text-center shadow-soft">
            <div className="text-2xl">{s.emoji}</div>
            <div className="font-display text-2xl font-extrabold text-white">{s.value}</div>
            <div className="text-[10px] font-semibold text-neutral-400 uppercase">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-neutral-800/70 border border-white/10 p-5 shadow-soft">
        <h3 className="font-display text-lg font-extrabold text-white mb-4">Achievements</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ACHIEVEMENTS.map(a => {
            const isUnlocked = unlocked.has(a.id);
            return (
              <motion.div
                key={a.id}
                whileHover={{ scale: 1.04 }}
                className={`rounded-2xl p-3 text-center border ${isUnlocked ? 'bg-gradient-to-b from-yellow-400/20 to-amber-600/20 border-yellow-400/40' : 'bg-neutral-900/60 border-white/5 opacity-50'}`}
              >
                <div className={`text-3xl ${isUnlocked ? '' : 'grayscale'}`}>{a.icon}</div>
                <div className="font-bold text-xs text-white mt-1">{a.name}</div>
                <div className="text-[9px] text-neutral-400 mt-0.5">{a.description}</div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl bg-neutral-800/70 border border-white/10 p-5 shadow-soft flex items-center justify-center">
        <ProgressRing value={(profile.xp / profile.xpToNext) * 100} size={120} color="#FACC15" label={`${profile.level}`} sublabel="LEVEL" />
      </div>
    </div>
  );
}
