import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';
import GameButton from './GameButton';
import type { Priority, Category, Subtask } from '../types';
import { CATEGORY_META } from '../lib/gamification';
import { uid } from '../lib/gamification';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (t: any) => void;
}

export default function AddTaskModal({ open, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('work');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [subInput, setSubInput] = useState('');

  const reset = () => {
    setTitle(''); setDescription(''); setCategory('work'); setPriority('medium'); setDueDate(''); setSubtasks([]); setSubInput('');
  };

  const submit = () => {
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), description: description.trim() || undefined, category, priority, dueDate: dueDate || undefined, subtasks, xp: 0, coins: 0 });
    reset();
    onClose();
  };

  const addSub = () => {
    if (!subInput.trim()) return;
    setSubtasks(prev => [...prev, { id: uid(), title: subInput.trim(), done: false }]);
    setSubInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onClick={e => e.stopPropagation()}
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-gradient-to-b from-neutral-800 to-neutral-900 border border-white/10 p-5 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-extrabold text-white">New Quest</h2>
              <button onClick={onClose} className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10"><X className="w-5 h-5" /></button>
            </div>

            <label className="block text-xs font-bold text-neutral-400 mb-1">Title</label>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs doing?"
              className="w-full px-4 py-3 rounded-2xl bg-neutral-700/60 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-violet-500 mb-3" />

            <label className="block text-xs font-bold text-neutral-400 mb-1">Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={2}
              className="w-full px-4 py-3 rounded-2xl bg-neutral-700/60 border border-white/10 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-violet-500 mb-3" />

            <label className="block text-xs font-bold text-neutral-400 mb-2">Category</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {(Object.keys(CATEGORY_META) as Category[]).map(c => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-bold border transition ${category === c ? 'bg-white/20 border-white/40 text-white' : 'bg-neutral-700/40 border-white/10 text-neutral-300'}`}>
                  {CATEGORY_META[c].emoji} {CATEGORY_META[c].label}
                </button>
              ))}
            </div>

            <label className="block text-xs font-bold text-neutral-400 mb-2">Priority</label>
            <div className="flex gap-2 mb-3">
              {(['low','medium','high'] as Priority[]).map(p => (
                <button key={p} onClick={() => setPriority(p)}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold border transition ${priority === p ? 'bg-white/20 border-white/40 text-white' : 'bg-neutral-700/40 border-white/10 text-neutral-300'}`}>
                  {p === 'low' ? '🟢 Low' : p === 'medium' ? '🟠 Medium' : '🔴 High'}
                </button>
              ))}
            </div>

            <label className="block text-xs font-bold text-neutral-400 mb-1">Due date</label>
            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-neutral-700/60 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-violet-500 mb-3" />

            <label className="block text-xs font-bold text-neutral-400 mb-1">Subtasks</label>
            <div className="flex gap-2 mb-2">
              <input value={subInput} onChange={e => setSubInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSub())}
                placeholder="Add subtask" className="flex-1 px-3 py-2 rounded-xl bg-neutral-700/60 border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
              <GameButton size="sm" onClick={addSub}>Add</GameButton>
            </div>
            {subtasks.length > 0 && (
              <ul className="mb-3 space-y-1">
                {subtasks.map(s => (
                  <li key={s.id} className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-neutral-700/40 text-sm text-neutral-200">
                    {s.title}
                    <button onClick={() => setSubtasks(prev => prev.filter(x => x.id !== s.id))} className="text-neutral-500 hover:text-red-400">✕</button>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4">
              <GameButton variant="primary" size="lg" onClick={submit} className="w-full">Create Quest</GameButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
