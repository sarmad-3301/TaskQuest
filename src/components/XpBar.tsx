import { motion } from 'framer-motion';

interface Props {
  value: number; // current xp
  max: number;   // xp to next
  level?: number;
  height?: number;
}

export default function XpBar({ value, max, level, height = 14 }: Props) {
  const pct = Math.min(100, Math.max(0, (value / Math.max(1, max)) * 100));
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1 text-xs font-bold text-neutral-300">
        <span>XP</span>
        <span>{value} / {max}</span>
      </div>
      <div className="relative w-full rounded-full bg-neutral-800/80 border border-white/10 overflow-hidden shadow-inner" style={{ height }}>
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] animate-shimmer" />
        </motion.div>
        {level !== undefined && (
          <div className="absolute -top-1 -left-1">
            <span className="font-display text-[10px] font-bold text-white bg-violet-600 px-1.5 py-0.5 rounded-md shadow">Lv{level}</span>
          </div>
        )}
      </div>
    </div>
  );
}
