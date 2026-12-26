import { motion, AnimatePresence } from 'framer-motion';
import GameButton from './GameButton';

interface Props {
  open: boolean;
  title: string;
  subtitle?: string;
  rewards: { label: string; value: string; emoji: string }[];
  onClose: () => void;
}

export default function RewardPopup({ open, title, subtitle, rewards, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.6, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            onClick={e => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-violet-600 to-indigo-800 p-6 text-center shadow-2xl border border-white/20 overflow-hidden"
          >
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.6),transparent_60%)]" />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 300 }}
              className="relative text-5xl mb-2"
            >🎉</motion.div>
            <h2 className="relative font-display text-2xl font-extrabold text-white">{title}</h2>
            {subtitle && <p className="relative text-white/80 text-sm mt-1">{subtitle}</p>}
            <div className="relative mt-4 grid grid-cols-2 gap-3">
              {rewards.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.08, type: 'spring' }}
                  className="rounded-2xl bg-white/15 backdrop-blur p-3"
                >
                  <div className="text-2xl">{r.emoji}</div>
                  <div className="font-display font-extrabold text-white text-lg">{r.value}</div>
                  <div className="text-[10px] font-semibold text-white/70 uppercase">{r.label}</div>
                </motion.div>
              ))}
            </div>
            <div className="relative mt-5">
              <GameButton variant="gold" size="md" onClick={onClose} className="w-full">Awesome!</GameButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
