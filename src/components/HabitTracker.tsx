import { useState, FormEvent } from 'react';
import { GameState, Habit, SkillAttributes, QuestDifficulty } from '../types';
import { addXpAndGold } from '../data';
import { 
  Flame, Check, Plus, Dumbbell, Brain, Award, Palette, Heart, Users, RefreshCw, Zap
} from 'lucide-react';

interface HabitTrackerProps {
  state: GameState;
  onChange: (newState: GameState) => void;
}

export default function HabitTracker({ state, onChange }: HabitTrackerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly'>('daily');
  const [category, setCategory] = useState<keyof SkillAttributes>('health');
  const [difficulty, setDifficulty] = useState<QuestDifficulty>('Easy');

  const CATEGORIES: { value: keyof SkillAttributes; label: string; icon: any; color: string }[] = [
    { value: 'strength', label: 'Strength', icon: Dumbbell, color: 'text-orange-400' },
    { value: 'intelligence', label: 'Intelligence', icon: Brain, color: 'text-cyan-400' },
    { value: 'discipline', label: 'Discipline', icon: Award, color: 'text-purple-400' },
    { value: 'creativity', label: 'Creativity', icon: Palette, color: 'text-pink-400' },
    { value: 'health', label: 'Health', icon: Heart, color: 'text-red-400' },
    { value: 'socialSkills', label: 'Social Skills', icon: Users, color: 'text-emerald-400' }
  ];

  const handleCreateHabit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Calculate dynamic rewards based on difficulty
    let xp = 10;
    let gold = 5;
    if (difficulty === 'Medium') { xp = 18; gold = 9; }
    else if (difficulty === 'Hard') { xp = 30; gold = 15; }

    const newHabit: Habit = {
      id: `h_custom_${Date.now()}`,
      title: title.trim(),
      frequency,
      category,
      difficulty,
      streak: 0,
      completedToday: false,
      xpReward: xp,
      goldReward: gold
    };

    const updatedState = {
      ...state,
      habits: [...state.habits, newHabit],
      log: [
        {
          date: new Date().toISOString().split('T')[0],
          xpGained: 0,
          goldGained: 0,
          activity: `🆕 HABIT INITIALIZED: Locked in custom habit: "${title}"`
        },
        ...state.log
      ]
    };

    onChange(updatedState);
    setTitle('');
    setShowAddForm(false);
  };

  const handleToggleCompleted = (habitId: string) => {
    const habit = state.habits.find(h => h.id === habitId);
    if (!habit) return;

    if (habit.completedToday) {
      // Un-completing
      const updatedHabits = state.habits.map(h => {
        if (h.id === habitId) {
          return {
            ...h,
            completedToday: false,
            streak: Math.max(0, h.streak - 1)
          };
        }
        return h;
      });
      // Deduct XP and gold
      onChange({
        ...state,
        habits: updatedHabits,
        xp: Math.max(0, state.xp - habit.xpReward),
        gold: Math.max(0, state.gold - habit.goldReward)
      });
    } else {
      // Checked off!
      const updatedHabits = state.habits.map(h => {
        if (h.id === habitId) {
          return {
            ...h,
            completedToday: true,
            streak: h.streak + 1,
            lastCompleted: new Date().toISOString().split('T')[0]
          };
        }
        return h;
      });

      let updatedState = { ...state, habits: updatedHabits };
      
      const logMsg = `Calibrated healthy habit: "${habit.title}". Streak advanced to ${habit.streak + 1} day(s). Awarded +${habit.xpReward} XP, +${habit.goldReward} credits!`;
      const finalState = addXpAndGold(updatedState, habit.xpReward, habit.goldReward, logMsg);
      onChange(finalState);
    }
  };

  // Development helpers: allow resetting habits to test easily (simulate next day)
  const handleSimulateNextDay = () => {
    const updatedHabits = state.habits.map(h => {
      return {
        ...h,
        completedToday: false // Uncheck, but keep streaks!
      };
    });

    onChange({
      ...state,
      habits: updatedHabits,
      log: [
        {
          date: new Date().toISOString().split('T')[0],
          xpGained: 0,
          goldGained: 0,
          activity: '🔄 COGNITIVE LOG MATRIX RESET: Commenced new calibration cycle (All habits unchecked).'
        },
        ...state.log
      ]
    });
  };

  const handleDeleteHabit = (habitId: string) => {
    const updated = state.habits.filter(h => h.id !== habitId);
    onChange({ ...state, habits: updated });
  };

  return (
    <div className="space-y-6">
      {/* Tracker Headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
            <Flame className="w-6 h-6 text-brand-purple animate-pulse" /> Habit Tracker
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-sans">Strengthen synaptic connections by enforcing repetitive positive daily calibrations.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSimulateNextDay}
            className="px-3.5 py-2 border border-white/10 text-gray-400 hover:text-white rounded-xl text-xs font-mono uppercase flex items-center gap-1.5 transition-all cursor-pointer bg-white/5 active:scale-95"
            title="Saturate calendar day - Uncheck for testing"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Defrag Cycles
          </button>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2.5 bg-gradient-to-r from-brand-purple to-[#EC4899] text-white font-bold rounded-xl text-xs tracking-wider uppercase flex items-center gap-1.5 cursor-pointer shadow-lg shadow-brand-purple/20 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4 text-white stroke-[3px]" /> Inject Habit
          </button>
        </div>
      </div>

      {/* Deploy Habit Form */}
      {showAddForm && (
        <form onSubmit={handleCreateHabit} className="p-5 bg-brand-bg border border-white/10 rounded-3xl space-y-4 shadow-xl">
          <h3 className="font-mono text-xs uppercase tracking-widest text-brand-purple flex items-center gap-2">
            <Zap className="w-4 h-4" /> Sync Habit Calibration Schematic
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Habit Blueprint Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Code for 30 minutes / Hydrate 3 liters"
                  className="w-full bg-black/40 px-3 py-2.5 rounded-xl border border-white/10 text-sm text-white focus:outline-none focus:border-brand-purple"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Frequency Interval</label>
                <div className="flex gap-2">
                  {(['daily', 'weekly'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFrequency(f)}
                      className={`flex-1 py-1.5 rounded-xl border text-xs font-sans uppercase font-bold transition-all ${
                        frequency === f
                          ? 'bg-brand-purple/20 border-brand-purple text-brand-purple'
                          : 'bg-black/40 border-white/10 text-gray-400'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">RPG Link</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as keyof SkillAttributes)}
                    className="w-full bg-black/40 p-2 rounded-xl border border-white/10 text-xs text-white"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Inertia Level</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as QuestDifficulty)}
                    className="w-full bg-black/40 p-2 rounded-xl border border-white/10 text-xs text-white"
                  >
                    <option value="Easy">Easy (10 XP)</option>
                    <option value="Medium">Medium (18 XP)</option>
                    <option value="Hard">Hard (30 XP)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 pt-3 justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-white/5 border border-white/8 rounded-xl text-xs font-mono text-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-brand-purple to-[#EC4899] text-white font-bold rounded-xl text-xs hover:brightness-110 shadow-lg shadow-brand-purple/10"
                >
                  Confirm Schema
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Habits Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.habits.map((habit) => {
          const catObj = CATEGORIES.find(c => c.value === habit.category);
          const Icon = catObj?.icon || Brain;

          return (
            <div 
              key={habit.id} 
              className={`p-4 bg-white/5 border rounded-2xl relative flex justify-between items-center group transition-all ${
                habit.completedToday 
                  ? 'border-brand-purple/35 bg-brand-purple/5' 
                  : 'border-white/8 hover:border-white/15'
              }`}
            >
              {/* Highlight Bar */}
              <div className={`absolute top-0 bottom-0 left-0 w-[3px] rounded-l-md transition-colors ${
                habit.completedToday 
                  ? 'bg-brand-purple shadow-[0_0_8px_rgba(189,0,255,0.5)]' 
                  : 'bg-white/10 group-hover:bg-white/20'
              }`} />

              <div className="space-y-1 pl-1 pr-2">
                <div className="flex items-center gap-2">
                  <span className={`p-1 rounded-lg bg-black/20 ${catObj?.color || 'text-brand-purple'}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[10px] text-gray-500 font-mono capitalize">{habit.frequency} • {habit.category}</span>
                </div>

                <h4 className={`text-sm font-bold tracking-tight transition-colors ${
                  habit.completedToday ? 'text-gray-300' : 'text-white'
                }`}>
                  {habit.title}
                </h4>

                <div className="flex items-center gap-3 text-[10px] font-mono text-gray-400">
                  <span className="flex items-center gap-1 font-bold text-brand-purple">
                    <Flame className="w-3.5 h-3.5 text-brand-purple" /> Streaks: {habit.streak}
                  </span>
                  <span className="text-gray-600">|</span>
                  <span>+{habit.xpReward} XP</span>
                  <span>+{habit.goldReward} Cred.</span>
                </div>
              </div>

              {/* Secure Check-box Trigger */}
              <div className="flex items-center gap-2 z-10">
                <button
                  type="button"
                  onClick={() => handleToggleCompleted(habit.id)}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
                    habit.completedToday
                      ? 'bg-gradient-to-r from-brand-purple to-[#EC4899] border-transparent text-white shadow-lg shadow-brand-purple/30'
                      : 'bg-black/40 border-white/10 text-gray-500 hover:text-white hover:border-white/20'
                  }`}
                >
                  <Check className="w-4.5 h-4.5 stroke-[3px]" />
                </button>

                {habit.id.startsWith('h_custom_') && (
                  <button
                    onClick={() => handleDeleteHabit(habit.id)}
                    className="p-1 px-2 text-gray-500 hover:text-brand-red transition-colors cursor-pointer text-lg font-bold"
                    title="Dismantle habit"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
