'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';
import { api, getAuthToken } from '@/lib/api';

interface Habit {
  id: number;
  name: string;
  streak: number;
  last_completed_date: string | null;
}

export default function Dashboard() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabitName, setNewHabitName] = useState('');
  const [editHabitId, setEditHabitId] = useState<number | null>(null);
  const [editHabitName, setEditHabitName] = useState('');
  const [error, setError] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const token = getAuthToken();
    const auth = Boolean(token);
    setIsAuthenticated(auth);

    if (!auth) {
      setError('You are not signed in. Click profile => Sign in to fetch habit data.');
      return;
    }

    const loadHabits = async () => {
      try {
        const data = await api.getHabits();
        setHabits(data);
        setError('');
      } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Unable to load habits.';
        setError(message);
      }
    };

    loadHabits();
  }, []);

  const refreshHabits = async () => {
    try {
      const data = await api.getHabits();
      setHabits(data);
    } catch {
      setError('Unable to refresh habits.');
    }
  };

  const handleAddHabit = async () => {
    if (!isAuthenticated) {
      setError('Please sign in first.');
      return;
    }
    if (!newHabitName.trim()) return;
    try {
      const created = await api.createHabit({ name: newHabitName.trim() });
      setHabits((prev) => [created, ...prev]);
      setNewHabitName('');
      setError('');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to add habit.';
      setError(message);
    }
  };

  const startEditing = (habit: Habit) => {
    setEditHabitId(habit.id);
    setEditHabitName(habit.name);
  };

  const cancelEditing = () => {
    setEditHabitId(null);
    setEditHabitName('');
  };

  const handleUpdateHabit = async (habit: Habit) => {
    if (!isAuthenticated) {
      setError('Please sign in first.');
      return;
    }
    if (!editHabitName.trim()) return;
    try {
      const updated = await api.updateHabit(habit.id, { name: editHabitName.trim() });
      setHabits((prev) => prev.map((h) => (h.id === habit.id ? updated : h)));
      cancelEditing();
      setError('');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to update habit.';
      setError(message);
    }
  };

  const handleDeleteHabit = async (habit: Habit) => {
    if (!isAuthenticated) {
      setError('Please sign in first.');
      return;
    }
    try {
      await api.deleteHabit(habit.id);
      setHabits((prev) => prev.filter((h) => h.id !== habit.id));
      setError('');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to delete habit.';
      setError(message);
    }
  };

  const handleCompleteHabit = async (habit: Habit) => {
    if (!isAuthenticated) {
      setError('Please sign in first.');
      return;
    }
    try {
      const completed = await api.completeHabit(habit.id);
      setHabits((prev) => prev.map((h) => (h.id === habit.id ? completed : h)));
      setError('');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to complete habit.';
      setError(message);
    }
  };

  const completedToday = (habit: Habit) => habit.last_completed_date === today;

  return (
    <section className="py-20 px-6 container mx-auto">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl font-bold tracking-tight mb-2">
            Your <span className="text-neon-blue">Habits</span>
          </h2>
          <p className="text-gray-400 max-w-2xl">
            Track your daily progress and maintain consistency. Small steps every day lead to massive momentum.
          </p>
        </div>
        <button
          onClick={refreshHabits}
          className="rounded-lg border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          Refresh
        </button>
      </div>

      {!isAuthenticated ? (
        <div className="glass-panel p-8 rounded-xl border border-white/10 text-center">
          <p className="text-white mb-4">You are not signed in.</p>
          <p className="text-gray-400 mb-4">Press sign in on the profile button to authenticate, then load your habits on this page.</p>
          <button
            onClick={() => window.location.href = '/auth'}
            className="rounded-xl bg-neon-blue px-6 py-2 text-white font-semibold hover:bg-neon-blue/80"
          >
            Sign In
          </button>
        </div>
      ) : (
        <>


      {/* stats + graph */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="glass-panel p-4 rounded-xl border border-white/10">
          <p className="text-sm text-gray-400">Total Habits</p>
          <h3 className="text-3xl font-bold">{habits.length}</h3>
        </div>
        <div className="glass-panel p-4 rounded-xl border border-white/10">
          <p className="text-sm text-gray-400">Best Streak</p>
          <h3 className="text-3xl font-bold">{Math.max(0, ...habits.map((h) => h.streak))}</h3>
        </div>
        <div className="glass-panel p-4 rounded-xl border border-white/10">
          <p className="text-sm text-gray-400">Habits Completed Today</p>
          <h3 className="text-3xl font-bold">{habits.filter(completedToday).length}</h3>
        </div>
      </div>

      <div className="mb-8 glass-panel p-4 rounded-xl border border-white/10">
        <h4 className="text-lg font-semibold mb-2">Streak Overview</h4>
        {habits.length === 0 ? (
          <p className="text-gray-400">No graphs to show yet. Add habits to start tracking streaks.</p>
        ) : (
          <div className="space-y-3">
            {habits.map((habit) => {
              const width = Math.min(100, habit.streak * 8);
              return (
                <div key={habit.id}>
                  <div className="mb-1 flex items-center justify-between text-sm text-white/80">
                    <span>{habit.name}</span>
                    <span>{habit.streak}d</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-800 overflow-hidden">
                    <div className="h-full bg-neon-blue" style={{ width: `${width}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mb-6 flex items-center gap-3">
        <input
          value={newHabitName}
          onChange={(e) => setNewHabitName(e.target.value)}
          className="w-full rounded-xl border border-white/20 bg-black/40 px-4 py-2 text-white outline-none focus:border-neon-blue"
          placeholder="Add new habit..."
        />
        <button
          onClick={handleAddHabit}
          className="rounded-xl bg-neon-green px-5 py-2 text-black font-semibold hover:bg-neon-green/90"
        >
          Add
        </button>
      </div>

      {error && <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/50 p-3 text-sm text-red-300">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {habits.map((habit, index) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: index * 0.05, type: "spring", stiffness: 100 }}
              className="glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-1 w-full bg-gray-800" />
              <div
                className={`absolute top-0 left-0 h-1 ${completedToday(habit) ? 'bg-neon-green' : 'bg-neon-blue'}`}
                style={{ width: `${Math.min(100, habit.streak * 8)}%` }}
              />

              <div className="mb-3 flex items-start justify-between gap-2">
                {editHabitId === habit.id ? (
                  <input
                    value={editHabitName}
                    onChange={(e) => setEditHabitName(e.target.value)}
                    className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-white"
                  />
                ) : (
                  <h3 className="text-xl font-semibold text-white">{habit.name}</h3>
                )}

                <div className="flex items-center gap-2">
                  {editHabitId === habit.id ? (
                    <>
                      <button onClick={() => handleUpdateHabit(habit)} className="text-NeonBlue text-sm font-semibold">Save</button>
                      <button onClick={cancelEditing} className="text-gray-400 text-sm">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEditing(habit)} className="text-white/80 hover:text-white">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDeleteHabit(habit)} className="text-white/80 hover:text-white">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="mb-4 flex items-center justify-between text-sm text-gray-400">
                <span>{habit.streak} Day Streak</span>
                <span>{completedToday(habit) ? 'Completed today' : 'Not completed yet'}</span>
              </div>

              <button
                onClick={() => handleCompleteHabit(habit)}
                className={`mt-2 w-full rounded-lg px-4 py-2 font-semibold ${completedToday(habit) ? 'bg-neon-green/50 text-black' : 'bg-neon-blue text-white'}`}
              >
                {completedToday(habit) ? 'Completed Today' : 'Mark Completed'}
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      </>
      )}
    </section>
  );
}

