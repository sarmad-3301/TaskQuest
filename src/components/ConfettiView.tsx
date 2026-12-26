import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Props { trigger: number; }

const COLORS = ['#7C3AED', '#F97316', '#22C55E', '#FACC15', '#EC4899', '#3B82F6'];

interface Piece { id: number; left: number; delay: number; color: string; size: number; rot: number; dx: number; dur: number; }

export default function ConfettiView({ trigger }: Props) {
  const [pieces, setPieces] = useState<Piece[]>([]);
  useEffect(() => {
    if (!trigger) return;
    const arr: Piece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.3,
      color: COLORS[i % COLORS.length],
      size: 6 + Math.random() * 8,
      rot: Math.random() > 0.5 ? 0 : 1,
      dx: (Math.random() - 0.5) * 200,
      dur: 1.4 + Math.random() * 0.6,
    }));
    setPieces(arr);
    const t = setTimeout(() => setPieces([]), 1600);
    return () => clearTimeout(t);
  }, [trigger]);
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <AnimatePresence>
        {pieces.map(p => (
          <motion.div
            key={`${trigger}-${p.id}`}
            initial={{ y: -20, x: 0, opacity: 1, rotate: 0 }}
            animate={{ y: window.innerHeight + 40, x: p.dx, opacity: 0, rotate: 720 }}
            transition={{ duration: p.dur, delay: p.delay, ease: 'easeIn' }}
            style={{ position: 'absolute', left: `${p.left}%`, top: 0, width: p.size, height: p.size, background: p.color, borderRadius: p.rot ? '50%' : '2px' }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
