import { motion } from 'framer-motion';

interface Props { value: number; }

export default function GemCounter({ value }: Props) {
  return (
    <motion.div
      key={value}
      initial={{ scale: 1.2 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 14 }}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 shadow-bevel"
    >
      <span className="text-lg">💎</span>
      <span className="font-display font-extrabold text-white">{value}</span>
    </motion.div>
  );
}
