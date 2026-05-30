import { useState, FormEvent } from 'react';
import { GameState, Quest, QuestType, QuestDifficulty, SkillAttributes } from '../types';
import { addXpAndGold } from '../data';
import { 
  Plus, Check, Award, Calendar, RefreshCw, Zap, Flame, Trash2, 
  Dumbbell, Brain, Award as DisciplineIcon, Palette, Heart, Users, MessageSquare, CornerDownRight
} from 'lucide-react';

interface QuestCenterProps {
  state: GameState;
  onChange: (newState: GameState) => void;
}

export default function QuestCenter({ state, onChange }: QuestCenterProps) {
  const [filter, setFilter] = useState<QuestType>('daily');
  const [showAddForm, setShowAddForm] = useState(false);

  // New Quest Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<QuestType>('daily');
  const [difficulty, setDifficulty] = useState<QuestDifficulty>('Easy');
  const [category, setCategory] = useState<keyof SkillAttributes>('discipline');

  const CATEGORIES: { value: keyof SkillAttributes; label: string; icon: any; color: string }[] = [
    { value: 'strength', label: 'Strength', icon: Dumbbell, color: 'text-orange-400' },
    { value: 'intelligence', label: 'Intelligence', icon: Brain, color: 'text-cyan-400' },
    { value: 'discipline', label: 'Discipline', icon: DisciplineIcon, color: 'text-purple-450' },
    { value: 'creativity', label: 'Creativity', icon: Palette, color: 'text-pink-400' },
    { value: 'health', label: 'Health', icon: Heart, color: 'text-red-400' },
    { value: 'socialSkills', label: 'Social Skills', icon: Users, color: 'text-emerald-400' }
  ];

  const handleCreateQuest = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Calculate XP and Gold Rewards based on difficulty combined with task type (Dailies slightly lower, Monthlies highest)
    let xp = 20;
    let gold = 10;

    const diffMultiplier = {
      Easy: 1.0,
      Medium: 2.2,
      Hard: 5.0,
      Elite: 10.0
    };

    const typeWeight = {
      daily: 1.0,
      weekly: 2.5,
      monthly: 6.0
    };

    const multiplier = diffMultiplier[difficulty];
    const weight = typeWeight[type];

    xp = Math.round(xp * multiplier * weight);
    gold = Math.round(gold * multiplier * weight);

    const newQuest: Quest = {
      id: `q_custom_${Date.now()}`,
      title: title.trim(),
      description: description.trim() || 'No cybernetic sub-details provided.',
      type,
      difficulty,
      completed: false,
      xpReward: xp,
      goldReward: gold,
      category
    };

    const updatedState = {
      ...state,
      quests: [newQuest, ...state.quests],
      log: [
        {
          date: new Date().toISOString().split('T')[0],
          xpGained: 0,
          goldGained: 0,
          activity: `🆕 QUEST MEMORIZED: Added custom ${type} quest: "${title}"`
        },
        ...state.log
      ]
    };

    onChange(updatedState);
    setTitle('');
    setDescription('');
    setDifficulty('Easy');
    setType('daily');
    setCategory('discipline');
    setShowAddForm(false);
  };

  const handleCompleteQuest = (questId: string) => {
    const quest = state.quests.find(q => q.id === questId);
    if (!quest || quest.completed) return;

    // Update quest state to completed
    const updatedQuests = state.quests.map(q => {
      if (q.id === questId) {
        return { ...q, completed: true, completedAt: new Date().toISOString() };
      }
      return q;
    });

    // Award rewards
    let tempState = { ...state, quests: updatedQuests };
    
    // Boost matching Attribute slightly upon completing Hard/Elite/Weekly/Monthly tasks!
    const isMajorQuest = quest.type !== 'daily' || quest.difficulty === 'Hard' || quest.difficulty === 'Elite';
    let attributeLog = '';
    
    if (isMajorQuest) {
      tempState.attributes[quest.category] += 1;
      attributeLog = ` Spliced +1 to ${quest.category.toUpperCase()}!`;
    }

    const rewardLog = `Conquered quest payload [${quest.type.toUpperCase()}]: "${quest.title}". Earned ${quest.xpReward} XP, ${quest.goldReward} credits.${attributeLog}`;
    
    const finalState = addXpAndGold(tempState, quest.xpReward, quest.goldReward, rewardLog);
    
    onChange(finalState);
  };

  const handleDeleteQuest = (questId: string) => {
    const updatedQuests = state.quests.filter(q => q.id !== questId);
    onChange({
      ...state,
      quests: updatedQuests
    });
  };

  // Group and filter
  const pendingQuests = state.quests.filter(q => !q.completed && q.type === filter);
  const completedQuests = state.quests.filter(q => q.completed && q.type === filter);

  return (
    <div className="space-y-6">
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
            <Zap className="w-6 h-6 text-brand-cyan animate-pulse" /> Quest Center
          </h1>
          <p className="text-xs text-gray-400 mt-1">Acquire experience points and credits by overriding real-world inertia vectors.</p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-cyan to-brand-purple text-black font-bold rounded-xl text-xs tracking-wider uppercase flex items-center gap-1.5 cursor-pointer shadow-lg shadow-brand-cyan/20 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4 text-black stroke-[3px]" /> Inject Quest
        </button>
      </div>

      {/* Inject Quest Form Modal overlay element */}
      {showAddForm && (
        <form onSubmit={handleCreateQuest} className="p-5 bg-brand-bg border border-white/10 rounded-3xl space-y-4 shadow-xl">
          <h3 className="font-mono text-xs uppercase tracking-widest text-brand-cyan flex items-center gap-2">
            <CornerDownRight className="w-4 h-4" /> Deploy Custom Objective Schematic
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Quest Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Write chapter draft / Gym power lifts"
                  className="w-full bg-black/40 px-3 py-2.5 rounded-xl border border-white/10 text-sm text-white focus:outline-none focus:border-brand-cyan"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Sub-Matrix Details</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe necessary milestones to confirm completion safely."
                  rows={2}
                  className="w-full bg-black/40 px-3 py-2 rounded-xl border border-white/10 text-xs text-gray-300 focus:outline-none focus:border-brand-cyan"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Interval</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as QuestType)}
                    className="w-full bg-black/40 p-2 rounded-xl border border-white/10 text-xs text-white"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as QuestDifficulty)}
                    className="w-full bg-black/40 p-2 rounded-xl border border-white/10 text-xs text-white"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                    <option value="Elite">Elite</option>
                  </select>
                </div>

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
              </div>

              <div className="p-3 bg-black/20 rounded-xl border border-white/5 flex justify-between items-center">
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-gray-500 font-mono">Simulated Reward Matrix:</span>
                  <div className="flex items-center gap-3 mt-1 text-xs">
                    <span className="text-brand-cyan font-mono font-bold">XP: +{Math.round(20 * (difficulty === 'Easy'?1:difficulty==='Medium'?2.2:difficulty==='Hard'?5:10) * (type==='daily'?1:type==='weekly'?2.5:6))}</span>
                    <span className="text-brand-orange font-mono font-bold">Credits: +{Math.round(10 * (difficulty === 'Easy'?1:difficulty==='Medium'?2.2:difficulty==='Hard'?5:10) * (type==='daily'?1:type==='weekly'?2.5:6))}</span>
                  </div>
                </div>

                {/* Confirm Buttons */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-3 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-mono text-gray-400 border border-white/8"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-2 bg-gradient-to-r from-brand-cyan to-brand-purple text-black font-bold rounded-xl text-xs hover:brightness-110"
                  >
                    Inject
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Interval Filters */}
      <div className="flex bg-white/5 p-1 rounded-2xl border border-white/8 max-w-sm">
        {(['daily', 'weekly', 'monthly'] as QuestType[]).map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`flex-1 py-1.5 text-center text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              filter === t
                ? 'bg-white/10 border border-white/10 text-brand-cyan shadow-sm shadow-brand-cyan/10'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {t}s
          </button>
        ))}
      </div>

      {/* Quest Columns / Lists */}
      <div className="space-y-4">
        
        {/* Pending Quests Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1 text-gray-450">
            <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#93bade] font-bold text-glow-cyan">Pending Missions ({pendingQuests.length})</h4>
          </div>

          {pendingQuests.length === 0 ? (
            <div className="text-center py-8 rounded-2xl bg-white/5 border border-dashed border-white/10">
              <p className="text-xs text-gray-500 font-mono">All objectives secured. Perfect operational environment status.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingQuests.map((quest) => {
                const catObj = CATEGORIES.find(c => c.value === quest.category);
                const Icon = catObj?.icon || DisciplineIcon;
                
                return (
                  <div 
                    key={quest.id} 
                    className="p-4 bg-white/5 border border-white/8 rounded-2xl relative group hover:border-brand-cyan/20 hover:shadow-lg hover:shadow-brand-cyan/[0.02] transition-all flex justify-between items-start gap-3"
                  >
                    {/* Decorative active glow accent */}
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-brand-cyan to-brand-purple rounded-l-md" />

                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`p-1.5 rounded-lg bg-black/20 ${catObj?.color || 'text-brand-cyan'}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                          quest.difficulty === 'Easy' ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/15' :
                          quest.difficulty === 'Medium' ? 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/15' :
                          quest.difficulty === 'Hard' ? 'bg-brand-purple/15 text-brand-purple border-brand-purple/15' :
                          'bg-brand-red/15 text-brand-red border-brand-red/15 animate-pulse'
                        }`}>
                          {quest.difficulty}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono capitalize">{quest.category}</span>
                      </div>

                      <h4 className="font-bold text-gray-100 group-hover:text-white transition-colors capitalize text-sm">{quest.title}</h4>
                      <p className="text-xs text-gray-400 leading-relaxed truncate group-hover:whitespace-normal group-hover:text-gray-300">{quest.description}</p>

                      <div className="flex items-center gap-3 pt-1 text-[10px] font-mono text-gray-400">
                        <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-brand-cyan" /> +{quest.xpReward} XP</span>
                        <span className="flex items-center gap-0.5"><Award className="w-3 h-3 text-brand-orange" /> +{quest.goldReward} Credits</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleCompleteQuest(quest.id)}
                        className="w-10 h-10 rounded-xl bg-white/5 text-brand-cyan border border-white/8 hover:bg-brand-cyan hover:text-black hover:border-brand-cyan transition-all flex items-center justify-center cursor-pointer active:scale-95 shadow-sm"
                        title="Secure Node / Complete Task"
                      >
                        <Check className="w-5 h-5 font-bold" />
                      </button>
                      
                      {quest.id.startsWith('q_custom_') && (
                        <button 
                          onClick={() => handleDeleteQuest(quest.id)}
                          className="w-8 h-10 rounded-xl text-gray-500 hover:text-brand-red transition-colors flex items-center justify-center cursor-pointer"
                          title="Erase Objective"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Completed Quests Section */}
        {completedQuests.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 px-1 text-gray-400">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-light-emerald font-bold">Archived Nodes ({completedQuests.length})</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-50">
              {completedQuests.slice(0, 4).map((quest) => (
                <div 
                  key={quest.id} 
                  className="p-3 bg-white/5 border border-white/5 rounded-2xl relative flex justify-between items-center"
                >
                  <div>
                    <h5 className="text-xs font-bold text-gray-400 line-through capitalize">{quest.title}</h5>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">Payload processed: {quest.completedAt ? new Date(quest.completedAt).toLocaleDateString() : 'Secure subnet completed'}</p>
                  </div>
                  <Check className="w-4 h-4 text-emerald-500" />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
