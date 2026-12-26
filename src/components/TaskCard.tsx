import { motion } from 'framer-motion';
import { Check, Trash2, ChevronDown } from 'lucide-react';
import type { Task } from '../types';
import { CATEGORY_META } from '../lib/gamification';

interface Props {
  task: Task;
  onComplete: () => void;
  onDelete: () => void;
  onToggleSubtask: (subId: string) => void;
  expanded: boolean;
  onToggleExpand: () => void;
}

const priorityColor: Record<string, string> = { low: 'bg-green-500', medium: 'bg-orange-500', high: 'bg-red-500' };

export default function TaskCard({ task, onComplete, onDelete, onToggleSubtask, expanded, onToggleExpand }: Props) {
  const cat = CATEGORY_META[task.category];
  const done = task.completed;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`relative rounded-3xl p-4 border border-white/10 ${done ? 'bg-white/5 opacity-70' : 'bg-gradient-to-br from-neutral-800/90 to-neutral-900/90'} shadow-soft`}
    >
      <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-3xl" style={{ background: cat.color }} />
      <div className="flex items-start gap-3 pl-2">
        <button
          onClick={onComplete}
          disabled={done}
          className={`mt-0.5 w-9 h-9 rounded-2xl border-2 flex items-center justify-center transition-all ${done ? 'bg-green-500 border-green-500' : 'bg-neutral-700/60 border-white/20 hover:border-green-400 hover:bg-green-500/20'}`}
        >
          {done && <Check className="w-5 h-5 text-white" strokeWidth={3} />}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-base">{cat.emoji}</span>
            <h3 className={`font-bold text-white ${done ? 'line-through text-neutral-400' : ''}`}>{task.title}</h3>
            <span className={`w-2 h-2 rounded-full ${priorityColor[task.priority]}`} title={task.priority} />
          </div>
          {task.description && <p className="text-sm text-neutral-400 mt-0.5 line-clamp-2">{task.description}</p>}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-lg bg-white/10 text-neutral-300">{cat.label}</span>
            {task.dueDate && <span className="text-xs font-semibold px-2 py-0.5 rounded-lg bg-white/10 text-neutral-300">📅 {task.dueDate}</span>}
            {task.subtasks.length > 0 && (
              <button onClick={onToggleExpand} className="text-xs font-semibold px-2 py-0.5 rounded-lg bg-white/10 text-neutral-300 flex items-center gap-1">
                {task.subtasks.filter(s=>s.done).length}/{task.subtasks.length} subtasks <ChevronDown className={`w-3 h-3 transition ${expanded?'rotate-180':''}`} />
              </button>
            )}
            <span className="text-xs font-bold text-yellow-400">+{task.xp} XP</span>
            <span className="text-xs font-bold text-amber-400">+{task.coins} 🪙</span>
          </div>
          {expanded && task.subtasks.length > 0 && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-3 space-y-1.5">
              {task.subtasks.map(s => (
                <button key={s.id} onClick={() => onToggleSubtask(s.id)} className="flex items-center gap-2 w-full text-left px-2 py-1.5 rounded-xl hover:bg-white/5">
                  <span className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center ${s.done ? 'bg-green-500 border-green-500' : 'border-white/20'}`}>
                    {s.done && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                  </span>
                  <span className={`text-sm ${s.done ? 'line-through text-neutral-500' : 'text-neutral-200'}`}>{s.title}</span>
                </button>
              ))}
            </motion.div>
          )}
        </div>
        <button onClick={onDelete} className="p-2 rounded-xl text-neutral-500 hover:text-red-400 hover:bg-red-500/10">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
