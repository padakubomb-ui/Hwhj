import { useState, useEffect } from 'react';
import { GameState } from './types';
import { DEFAULT_STATE } from './data';
import Onboarding from './components/Onboarding';
import AvatarDisplay from './components/AvatarDisplay';
import QuestCenter from './components/QuestCenter';
import HabitTracker from './components/HabitTracker';
import BossBattles from './components/BossBattles';
import SkillTree from './components/SkillTree';
import Achievements from './components/Achievements';
import AICoach from './components/AICoach';
import Settings from './components/Settings';

import { 
  User, Zap, Flame, Swords, Cpu, Trophy, Settings as SettingsIcon, Activity,
  Dumbbell, Brain, Heart, Users, Palette, Trash2, Clock, Check, AlertCircle, ArrowUpRight
} from 'lucide-react';

export default function App() {
  const [state, setState] = useState<GameState | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'quests' | 'habits' | 'bosses' | 'skills' | 'achievements' | 'ai-coach' | 'settings'>('dashboard');

  // 1. Initial Load of Local Storage state
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ascend_rpg_state_v1.2');
      if (stored) {
        setState(JSON.parse(stored));
      } else {
        setState(DEFAULT_STATE);
      }
    } catch (err) {
      console.warn("Could not retrieve local storage state, initializing preset default: ", err);
      setState(DEFAULT_STATE);
    }
  }, []);

  // 2. Save inside Local Storage on mutate
  useEffect(() => {
    if (state) {
      localStorage.setItem('ascend_rpg_state_v1.2', JSON.stringify(state));
    }
  }, [state]);

  if (!state) {
    return (
      <div className="min-h-screen bg-[#07070c] text-slate-100 flex items-center justify-center font-mono">
        <Cpu className="w-12 h-12 text-cyan-400 animate-spin" />
      </div>
    );
  }

  // 3. Render Onboarding first if not completed yet
  if (!state.hasCompletedOnboarding) {
    return (
      <Onboarding 
        onComplete={(completedState) => setState(completedState)} 
      />
    );
  }

  const handleStateChange = (newState: GameState) => {
    setState(newState);
  };

  const handleResetData = () => {
    setState(DEFAULT_STATE);
    setActiveTab('dashboard');
  };

  // Stats summaries
  const pendingQuestsCount = state.quests.filter(q => !q.completed).length;
  const activeHabitsCount = state.habits.length;
  const defeatedBossesCount = state.bosses.filter(b => b.isDefeated).length;
  const isUpgradable = state.skillPoints > 0;

  return (
    <div className="min-h-screen bg-brand-bg text-slate-100 flex flex-col font-sans selection:bg-brand-cyan selection:text-black">
      {/* Background cyber grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111118_1px,transparent_1px),linear-gradient(to_bottom,#111118_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-35 pointer-events-none" />

      {/* Cyber ambient spotlights */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />

      {/* Futuristic Main Global Header */}
      <header className="bg-brand-bg/85 border-b border-white/10 backdrop-blur-md sticky top-0 z-40 shrink-0">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 md:gap-4 font-sans">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-cyan to-brand-purple rounded-lg rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)] relative">
              <Cpu className="-rotate-45 w-4.5 h-4.5 text-black stroke-[2.5px]" />
            </div>
            <div>
              <span className="font-mono text-[8px] tracking-[0.2em] text-brand-cyan block font-bold leading-none uppercase">NEURAL LINKED</span>
              <h1 className="text-lg font-black tracking-tight text-white uppercase flex items-center gap-1.5 leading-none mt-1.5 italic">
                ASCEND <span className="text-brand-cyan font-normal text-[10px] tracking-[0.2em] not-italic uppercase ml-1">v4.2.0</span>
              </h1>
            </div>
          </div>

          {/* Quick HUD Profile details */}
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
            
            {/* XP progress bars */}
            <div className="flex flex-col items-end min-w-[120px]">
              <div className="flex justify-between w-full text-[9px] font-mono mb-1 uppercase tracking-widest text-gray-400 font-bold">
                <span>Vanguard III</span>
                <span>{state.xp} / {state.xpNeeded} XP</span>
              </div>
              <div className="w-36 bg-gray-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all duration-300" 
                  style={{ width: `${(state.xp / state.xpNeeded) * 100}%` }}
                />
              </div>
            </div>

            {/* Credits currency HUD element */}
            <div className="p-1 px-3 bg-white/5 border border-white/10 rounded-xl flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse shadow-[0_0_10px_rgba(255,138,0,0.5)]" />
              <div className="text-[10px] font-mono leading-none">
                <span className="text-gray-500 uppercase block text-[8px]">Gold Credits</span>
                <span className="text-brand-orange font-bold">{state.gold} CR</span>
              </div>
            </div>

            {/* Points Upgraded warning alert badge */}
            {isUpgradable && (
              <button 
                onClick={() => setActiveTab('skills')}
                className="p-1.5 bg-brand-purple/20 border border-brand-purple/30 rounded-lg text-[9px] font-mono text-brand-purple animate-pulse uppercase flex items-center gap-1 cursor-pointer active:scale-95"
              >
                <AlertCircle className="w-3.5 h-3.5" /> +{state.skillPoints} POINTS
              </button>
            )}

          </div>

        </div>
      </header>

      {/* Main Core View Area Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 relative">
        
        {/* Navigation panel columns (Sidebar design on desktop) */}
        <nav className="lg:col-span-3 space-y-3 shrink-0">
          <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-[#BD00FF] px-2 select-none">MODULE NAVIGATOR</p>
          
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-3 rounded-2xl flex items-center gap-3 font-sans text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-white/5 border-brand-cyan/40 text-brand-cyan shadow-[0_0_15px_rgba(0,240,255,0.08)]'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span className="truncate">COMMAND DECK</span>
            </button>

            <button
              onClick={() => setActiveTab('quests')}
              className={`px-4 py-3 rounded-2xl flex items-center justify-between font-sans text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'quests'
                  ? 'bg-white/5 border-brand-cyan/40 text-brand-cyan shadow-[0_0_15px_rgba(0,240,255,0.08)]'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Zap className="w-4 h-4 shrink-0" />
                <span className="truncate">QUEST MATRIX</span>
              </div>
              {pendingQuestsCount > 0 && (
                <span className="text-[10px] px-1.5 rounded-full bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 font-mono">
                  {pendingQuestsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('habits')}
              className={`px-4 py-3 rounded-2xl flex items-center justify-between font-sans text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'habits'
                  ? 'bg-white/5 border-brand-purple/40 text-brand-purple shadow-[0_0_15px_rgba(189,0,255,0.08)]'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Flame className="w-4 h-4 shrink-0" />
                <span className="truncate">HABIT COGNITION</span>
              </div>
              {activeHabitsCount > 0 && (
                <span className="text-[10px] px-1.5 rounded-full bg-brand-purple/10 text-brand-purple border border-brand-purple/20 font-mono">
                  {activeHabitsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('bosses')}
              className={`px-4 py-3 rounded-2xl flex items-center justify-between font-sans text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'bosses'
                  ? 'bg-white/5 border-brand-red/40 text-brand-red shadow-[0_0_15px_rgba(255,77,77,0.08)]'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Swords className="w-4 h-4 shrink-0" />
                <span className="truncate">BOSS ARENA</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('skills')}
              className={`px-4 py-3 rounded-2xl flex items-center justify-between font-sans text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'skills'
                  ? 'bg-white/5 border-brand-orange/40 text-brand-orange shadow-[0_0_15px_rgba(255,138,0,0.08)]'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Activity className="w-4 h-4 shrink-0" />
                <span className="truncate">SKILL TREE MATRIX</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('achievements')}
              className={`px-4 py-3 rounded-2xl flex items-center justify-between font-sans text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'achievements'
                  ? 'bg-white/5 border-brand-orange/40 text-brand-orange shadow-[0_0_15px_rgba(255,138,0,0.08)]'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Trophy className="w-4 h-4 shrink-0" />
                <span className="truncate">ACHIEVEMENTS</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('ai-coach')}
              className={`px-4 py-3 rounded-2xl flex items-center justify-between font-sans text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'ai-coach'
                  ? 'bg-white/5 border-brand-cyan/40 text-brand-cyan shadow-[0_0_15px_rgba(0,240,255,0.08)]'
                  : 'bg-white/5 border-white/5 text-gray-450 hover:text-white hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <User className="w-4 h-4 shrink-0" />
                <span className="truncate">COACH HELIOS AI</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-3 rounded-2xl flex items-center justify-between font-sans text-xs uppercase tracking-wider font-bold transition-all border cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-white/5 border-white/30 text-white shadow-md'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <SettingsIcon className="w-4 h-4 shrink-0" />
                <span className="truncate">CONFIGURATION</span>
              </div>
            </button>
          </div>
        </nav>

        {/* Primary Workspace screen render */}
        <section className="lg:col-span-9 bg-white/5 border border-white/10 rounded-3xl p-5 md:p-6 backdrop-blur-md min-h-[500px]">
          
          {/* Render Active Tab Screen */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Profile HUD summary box row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-white/10 pb-6 relative">
                
                {/* Visual Avatar scanning grid segment */}
                <div className="md:col-span-4 flex justify-center">
                  <AvatarDisplay config={state.avatar} size="lg" isAnimated={true} />
                </div>

                {/* Text bio status details */}
                <div className="md:col-span-8 space-y-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-gray-450 tracking-[0.2em] uppercase">Active Agent Identity</span>
                    <h2 className="text-3xl font-black text-white leading-none uppercase tracking-tight italic">
                      {state.name}
                    </h2>
                    <p className="text-xs font-mono text-brand-cyan flex items-center gap-1.5 uppercase font-bold text-glow-cyan">
                      Class archetype: {state.avatar.classType}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 text-center pt-2">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/8 shadow-sm">
                      <span className="block text-[8px] text-gray-400 font-mono uppercase tracking-wider">Level Rank</span>
                      <span className="text-base font-bold text-white font-mono">{state.level}</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/5 border border-white/8 shadow-sm">
                      <span className="block text-[8px] text-gray-400 font-mono uppercase tracking-wider">Slayed Bosses</span>
                      <span className="text-base font-bold text-brand-red font-mono">{defeatedBossesCount}</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/5 border border-white/8 shadow-sm">
                      <span className="block text-[8px] text-gray-400 font-mono uppercase tracking-wider">Sync streak</span>
                      <span className="text-base font-bold text-brand-purple font-mono">{state.streak}D</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 italic font-mono leading-relaxed pt-2 select-all border-l-2 border-brand-cyan/20 pl-3">
                    "Level up Strength, Intelligence, and Discipline attributes. Difficult targets await in the Boss Arena."
                  </p>
                </div>
              </div>

              {/* Home Dashboard Stats and checklist widget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Left col: Current attribute progress values */}
                <div className="p-5 bg-white/5 border border-white/8 rounded-3xl space-y-4">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-brand-cyan font-bold uppercase tracking-wider block">Bio-Attribute Levels</span>
                    <button 
                      onClick={() => setActiveTab('skills')}
                      className="text-gray-400 hover:text-white transition-all text-[9.5px] flex items-center gap-1 cursor-pointer font-bold uppercase tracking-wider"
                    >
                      Detail specs <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {[
                      { key: 'strength', label: 'Mechanical Strength', icon: Dumbbell, color: 'text-brand-orange', hex: '#FF8A00' },
                      { key: 'intelligence', label: 'Synaptic Intelligence', icon: Brain, color: 'text-brand-cyan', hex: '#00F0FF' },
                      { key: 'health', label: 'Biological Health', icon: Heart, color: 'text-brand-red', hex: '#FF4D4D' },
                      { key: 'discipline', label: 'Operational Discipline', icon: Zap, color: 'text-brand-purple', hex: '#BD00FF' },
                      { key: 'creativity', label: 'Composite Creativity', icon: Palette, color: 'text-pink-400', hex: '#EC4899' },
                      { key: 'socialSkills', label: 'Signal Social Skills', icon: Users, color: 'text-emerald-400', hex: '#10B981' }
                    ].map((attr) => {
                      const val = state.attributes[attr.key as keyof typeof state.attributes] || 1;
                      const barsPercent = Math.min(100, (val / 10) * 100);
                      
                      return (
                        <div key={attr.key} className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="flex items-center gap-1.5 text-gray-300">
                              <attr.icon className={`w-3.5 h-3.5 ${attr.color}`} /> {attr.label}
                            </span>
                            <span className="text-white font-bold">Rank {val}</span>
                          </div>
                          <div className="h-1.5 bg-gray-900/50 block rounded-full border border-white/5 overflow-hidden">
                            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${barsPercent}%`, backgroundColor: attr.hex, boxShadow: `0 0 8px ${attr.hex}60` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right col: High-priority immediate tasks checklists */}
                <div className="p-5 bg-white/5 border border-white/8 rounded-3xl space-y-4">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-brand-purple font-bold uppercase tracking-wider block">Today's Calibration Cycles</span>
                    <button 
                      onClick={() => setActiveTab('quests')}
                      className="text-gray-400 hover:text-white transition-all text-[9.5px] flex items-center gap-1 cursor-pointer font-bold uppercase tracking-wider"
                    >
                      All missions <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Pending mini-check list of quests */}
                  <div className="space-y-2.5">
                    {state.quests.filter(q => !q.completed).slice(0, 3).map((quest) => (
                      <div 
                        key={quest.id} 
                        onClick={() => setActiveTab('quests')}
                        className="p-3 bg-white/5 border border-white/5 hover:border-brand-cyan/25 hover:bg-white/10 rounded-2xl flex items-center gap-3 cursor-pointer transition-all"
                      >
                        <div className="w-2 h-2 rounded-full bg-brand-cyan animate-ping shrink-0" />
                        <div className="min-w-0 flex-1">
                          <span className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">{quest.type} • {quest.category}</span>
                          <span className="text-xs font-bold text-gray-105 block truncate capitalize">{quest.title}</span>
                        </div>
                        <span className="text-[10px] font-mono text-brand-cyan">+{quest.xpReward}xp</span>
                      </div>
                    ))}

                    {/* Uncompleted habit targets */}
                    {state.habits.filter(h => !h.completedToday).slice(0, 2).map((h) => (
                      <div 
                        key={h.id} 
                        onClick={() => setActiveTab('habits')}
                        className="p-3 bg-white/5 border border-white/5 hover:border-brand-purple/25 hover:bg-white/10 rounded-2xl flex items-center gap-3 cursor-pointer transition-all"
                      >
                        <div className="w-2 h-2 rounded-full bg-brand-purple shrink-0" />
                        <div className="min-w-0 flex-1">
                          <span className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">Target Habit • Streak: {h.streak}</span>
                          <span className="text-xs font-bold text-gray-105 block truncate">{h.title}</span>
                        </div>
                        <span className="text-[10px] font-mono text-brand-purple">+{h.xpReward}xp</span>
                      </div>
                    ))}

                    {pendingQuestsCount === 0 && state.habits.filter(h => !h.completedToday).length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-sm text-gray-400 font-mono">Grid synced successfully. High performance cycles locked.</p>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Central coach telemetry prompt widget */}
              <div 
                onClick={() => setActiveTab('ai-coach')}
                className="p-5 bg-gradient-to-r from-brand-cyan/8 via-brand-purple/4 to-brand-bg border border-white/10 rounded-3xl flex items-center justify-between gap-4 cursor-pointer hover:border-brand-cyan/30 hover:-translate-y-0.5 transition-all shadow-md group shrink-0"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.25)] group-hover:scale-105 transition-transform animate-pulse">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm text-white font-bold tracking-wide uppercase">Consult Neural Coach HELIOS</h4>
                    <p className="text-[11px] text-gray-300 font-sans mt-1">Get custom AI productivity advice, fitness schematics, and goal tactics based on your profile attributes.</p>
                  </div>
                </div>
                <button className="text-xs text-brand-cyan font-mono font-bold hover:underline shrink-0 flex items-center gap-0.5 uppercase tracking-wider">
                  Secure link <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {activeTab === 'quests' && (
            <QuestCenter state={state} onChange={handleStateChange} />
          )}

          {activeTab === 'habits' && (
            <HabitTracker state={state} onChange={handleStateChange} />
          )}

          {activeTab === 'bosses' && (
            <BossBattles state={state} onChange={handleStateChange} />
          )}

          {activeTab === 'skills' && (
            <SkillTree state={state} onChange={handleStateChange} />
          )}

          {activeTab === 'achievements' && (
            <Achievements state={state} />
          )}

          {activeTab === 'ai-coach' && (
            <AICoach state={state} />
          )}

          {activeTab === 'settings' && (
            <Settings state={state} onChange={handleStateChange} onReset={handleResetData} />
          )}

        </section>

      </main>

      {/* Footer system diagnostics bar */}
      <footer className="py-4 border-t border-white/5 bg-brand-bg text-gray-500 text-center font-mono text-[9px] tracking-[0.2em] shrink-0 uppercase">
        <span>© ASCEND PLATFORM • SECURE TELEMETRY LINK PROTOCOL ACTIVE • MEMORY CLEAN</span>
      </footer>
    </div>
  );
}
