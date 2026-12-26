import { motion } from 'framer-motion';

interface Props { streak: number; }

export default function StreakBadge({ streak }: Props) {
  return (
    <motion.div
      key={streak}
      initial={{ scale: 1.4 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 shadow-bevel"
    >
      <motion.span
        animate={{ y: [0, -3, 0] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
        className="text-lg"
      >🔥</motion.span>
      <span className="font-display font-extrabold text-white">{streak}</span>
      <span className="text-xs font-bold text-white/80">day streak</span>
    </motion.div>
  );
}
