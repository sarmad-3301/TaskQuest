import { motion } from 'framer-motion';

interface Props { level: number; size?: 'sm' | 'md' | 'lg'; }

export default function LevelBadge({ level, size = 'md' }: Props) {
  const sz = size === 'sm' ? 'w-10 h-10 text-sm' : size === 'lg' ? 'w-20 h-20 text-2xl' : 'w-14 h-14 text-lg';
  return (
    <motion.div
      whileHover={{ rotate: -6, scale: 1.05 }}
      className={`relative ${sz} rounded-2xl bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500 shadow-bevel flex items-center justify-center`}
    >
      <span className="absolute inset-0 rounded-2xl bg-white/30" style={{ clipPath: 'polygon(0 0,100% 0,100% 45%,0 45%)' }} />
      <div className="relative flex flex-col items-center leading-none">
        <span className="text-[9px] font-bold text-amber-900/80">LVL</span>
        <span className="font-display font-extrabold text-amber-900">{level}</span>
      </div>
      <span className="absolute -top-1 -right-1 text-lg">⭐</span>
    </motion.div>
  );
}
