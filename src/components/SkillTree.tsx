import { GameState, SkillAttributes } from '../types';
import { 
  Plus, Dumbbell, Brain, Target, Palette, Heart, Users, ChevronRight, Zap
} from 'lucide-react';

interface SkillTreeProps {
  state: GameState;
  onChange: (newState: GameState) => void;
}

export default function SkillTree({ state, onChange }: SkillTreeProps) {
  const { skillPoints, attributes } = state;

  const SKILL_NODES: { 
    key: keyof SkillAttributes; 
    name: string; 
    description: string; 
    lore: string; 
    icon: any; 
    color: string; 
    categoryLore: string 
  }[] = [
    { 
      key: 'discipline', 
      name: 'Neural Discipline Core', 
      description: 'Strengthens focus matrices and reduces procrastination latency. Developed by core morning routines & meditation.',
      lore: 'Discipline provides the framework logic enabling continuous execution.',
      icon: Target, 
      color: 'from-purple-900 via-pink-950 to-slate-950 border-purple-500 shadow-purple-500/20 text-purple-400',
      categoryLore: 'Routine Tasks, Sleep Consistency & Habits'
    },
    { 
      key: 'intelligence', 
      name: 'Synaptic Processing Node', 
      description: 'Increasess logical calculations, analytical speed, and schematic acquisition. Upgrade via studying, books & coding labs.',
      lore: 'Knowledge structures allow Netrunners to easily reverse-engineer reality.',
      icon: Brain, 
      color: 'from-cyan-900 via-blue-950 to-slate-950 border-cyan-500 shadow-cyan-500/20 text-cyan-400',
      categoryLore: 'Deep Study, Code Labs, Technical Manuals'
    },
    { 
      key: 'creativity', 
      name: 'Imaginative Synthetic Ray', 
      description: 'Expands artistic exploration, drafting capabilities, and visual layout design. Boost via writing, music, or illustration.',
      lore: 'Unorthodox synapses trigger alternative solutions to standard system bugs.',
      icon: Palette, 
      color: 'from-pink-900 via-rose-950 to-slate-950 border-pink-500 shadow-pink-500/20 text-pink-400',
      categoryLore: 'Sketching, Content Composition, Audio Synths'
    },
    { 
      key: 'strength', 
      name: 'Biomechanical Actuator', 
      description: 'Sustains energy, muscle mass calibration, and structural load operations. Upgraded by compound lifting, running & physical calibration.',
      lore: 'The organic chassis must remain structurally robust to handle intensive mental loads.',
      icon: Dumbbell, 
      color: 'from-orange-900 via-amber-950 to-slate-950 border-orange-500 shadow-orange-500/20 text-orange-400',
      categoryLore: 'Weight Training, Cardio Protocols, Active Steps'
    },
    { 
      key: 'health', 
      name: 'Bio-Chemical Regulator', 
      description: 'Regulates circadian sleep architectures, hydration matrices, and vitamin counts. Boost via diet calibrators & clean rest.',
      lore: 'Circadian optimization removes biological performance bottlenecks.',
      icon: Heart, 
      color: 'from-red-900 via-orange-950 to-slate-950 border-red-500 shadow-red-500/20 text-red-400',
      categoryLore: 'Circadian Balance, Hydration Integration, Diet Controls'
    },
    { 
      key: 'socialSkills', 
      name: 'Neural Network Signal', 
      description: 'Amplifies persuasion vectors, social empathy protocols, and collaborative grid networking. Upgraded by mentoring & family support.',
      lore: 'No solo runner survives the mainframe; collaborative links double operational security.',
      icon: Users, 
      color: 'from-emerald-950 via-teal-950 to-slate-950 border-emerald-500 shadow-emerald-500/20 text-emerald-400',
      categoryLore: 'Coaching, Mutual Consulting, Live Grid Gatherings'
    }
  ];

  const handleUpgradeAttribute = (key: keyof SkillAttributes) => {
    if (skillPoints < 1) return;

    const updatedState = { ...state };
    updatedState.attributes[key] += 1;
    updatedState.skillPoints -= 1;

    // Log upgrade activity
    updatedState.log = [
      {
        date: new Date().toISOString().split('T')[0],
        xpGained: 0,
        goldGained: 0,
        activity: `⚙️ SYNAPSED CORE RECONFIGURED: Upgraded attribute [${key.toUpperCase()}] to level ${updatedState.attributes[key]}!`
      },
      ...updatedState.log
    ];

    // Check achievement triggers
    updatedState.achievements = updatedState.achievements.map((ach) => {
      if (ach.unlocked) return ach;
      if (ach.id === 'a5' && key === 'intelligence' && updatedState.attributes.intelligence >= 8) {
        updatedState.skillPoints += ach.pointsReward;
        updatedState.gold += 30; // standard unlock
        updatedState.log = [
          {
            date: new Date().toISOString().split('T')[0],
            xpGained: 0,
            goldGained: 30,
            activity: `🏆 ACHIEVEMENT UNLOCKED: "Vast Neural Directory". Upgrade Intelligence to Level 8!`
          },
          ...updatedState.log
        ];
        return { ...ach, unlocked: true, unlockedAt: new Date().toISOString() };
      }
      return ach;
    });

    onChange(updatedState);
  };

  return (
    <div className="space-y-6">
      {/* Skill tree headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
            <Zap className="w-6 h-6 text-brand-cyan animate-pulse" /> Attribute Decoders
          </h1>
          <p className="text-xs text-gray-400 mt-1">Solder permanent neuro-upgrades onto your organic operating chassis using earned Skill Points.</p>
        </div>

        {/* Available points status */}
        <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center gap-3">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">Core Skill Points:</span>
          <span className="text-xl font-bold font-mono text-brand-cyan text-glow-cyan flex items-center gap-1.5 animate-pulse">
            {skillPoints}
          </span>
        </div>
      </div>

      {/* Warning if 0 points */}
      {skillPoints === 0 && (
        <div className="p-3 text-center rounded-xl bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-xs font-mono">
          🚨 SYNAPTIQUE BUFFER EMPTY: Accumulate additional experience points to level up and unlock additional Skill Points.
        </div>
      )}

      {/* Skill tree nodes displays as stylized visual grid maps */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {SKILL_NODES.map((node) => {
          const NodeIcon = node.icon;
          const currentLevel = attributes[node.key];
          const hasPoints = skillPoints > 0;

          return (
            <div 
              key={node.key} 
              className={`rounded-3xl border border-white/10 p-5 bg-gradient-to-br from-white/5 to-white/2 flex flex-col justify-between`}
            >
              <div className="space-y-3">
                {/* Node title and rank badge */}
                <div className="flex justify-between items-start gap-2">
                  <div className="p-2 bg-black/40 rounded-xl border border-white/5">
                    <NodeIcon className="w-6 h-6 text-brand-cyan" />
                  </div>

                  <div className="text-right">
                    <span className="block text-[8px] tracking-wider text-gray-500 font-mono uppercase">Node Stage</span>
                    <span className="text-lg font-black font-mono text-white">RANK {currentLevel}</span>
                  </div>
                </div>

                {/* Main Information */}
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight leading-none mb-1">{node.name}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed min-h-[48px]">{node.description}</p>
                </div>

                {/* Lore Flavor Text */}
                <div className="p-2.5 rounded-xl bg-black/20 border border-white/5 border-dashed">
                  <p className="text-[10px] italic text-gray-400 leading-relaxed font-mono">"{node.lore}"</p>
                </div>
              </div>

              {/* Upgrade Trigger and categories indicator */}
              <div className="pt-4 border-t border-white/5 mt-4 space-y-3">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-gray-400 font-mono block">Sync Channels</span>
                  <span className="text-gray-300 text-xs font-bold font-sans block">{node.categoryLore}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpgradeAttribute(node.key)}
                    disabled={!hasPoints}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase font-sans tracking-wider flex items-center justify-center gap-1.5 transition-all text-black ${
                      hasPoints
                        ? 'bg-gradient-to-r from-brand-cyan to-brand-purple hover:brightness-110 active:scale-95 cursor-pointer shadow-lg shadow-brand-cyan/20'
                        : 'bg-white/5 border border-white/5 text-gray-500 cursor-not-allowed font-medium'
                    }`}
                  >
                    <Plus className="w-4 h-4 text-black stroke-[3px]" /> Allocate upgrade point
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
