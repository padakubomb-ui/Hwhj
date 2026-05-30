import { useState, FormEvent } from 'react';
import { GameState, BossBattle, Milestone } from '../types';
import { addXpAndGold } from '../data';
import { 
  Flame, ShieldAlert, Check, Plus, Skull, Swords, Zap, Eye, Trophy, Trash2 
} from 'lucide-react';

interface BossBattlesProps {
  state: GameState;
  onChange: (newState: GameState) => void;
}

export default function BossBattles({ state, onChange }: BossBattlesProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [bossName, setBossName] = useState('');
  const [bossAlias, setBossAlias] = useState('');
  const [bossDesc, setBossDesc] = useState('');
  const [rewardXp, setRewardXp] = useState(200);
  const [rewardGold, setRewardGold] = useState(120);

  // Milestone list for custom creation
  const [m1, setM1] = useState('Phase 1 Strategy setup');
  const [m2, setM2] = useState('Deep work execution marathon');
  const [m3, setM3] = useState('Primary launch confirmation');
  const [m4, setM4] = useState('Log retrospective feedback');

  // Interactive animations trigger
  const [bossAttackedId, setBossAttackedId] = useState<string | null>(null);

  const handleCreateBoss = (e: FormEvent) => {
    e.preventDefault();
    if (!bossName.trim()) return;

    const maxHp = 100;
    const damageShare = 25; // 4 milestones * 25

    const customBoss: BossBattle = {
      id: `boss_custom_${Date.now()}`,
      name: bossName.trim(),
      alias: bossAlias.trim() || 'Custom Mental Blockage',
      description: bossDesc.trim() || 'A heavy psychic fortress preventing task execution.',
      maxHealth: maxHp,
      health: maxHp,
      isDefeated: false,
      rewardXp,
      rewardGold,
      avatarClass: 'from-red-950 via-rose-950 to-stone-950 border-rose-500 shadow-rose-500/50',
      milestones: [
        { id: `b_m_${Date.now()}_1`, title: m1 || 'Establish core system setup', completed: false, damageValue: damageShare },
        { id: `b_m_${Date.now()}_2`, title: m2 || 'Execute principal focus matrix task', completed: false, damageValue: damageShare },
        { id: `b_m_${Date.now()}_3`, title: m3 || 'Deploy output files cleanly', completed: false, damageValue: damageShare },
        { id: `b_m_${Date.now()}_4`, title: m4 || 'Secure feedback review loops', completed: false, damageValue: damageShare }
      ]
    };

    onChange({
      ...state,
      bosses: [...state.bosses, customBoss],
      log: [
        {
          date: new Date().toISOString().split('T')[0],
          xpGained: 0,
          goldGained: 0,
          activity: `👹 BOSS SUMMONED: Engaged battle sequence against "${bossName}"!`
        },
        ...state.log
      ]
    });

    setBossName('');
    setBossAlias('');
    setBossDesc('');
    setShowAddForm(false);
  };

  const handleCompleteMilestone = (bossId: string, milestoneId: string) => {
    // Attack hit animation
    setBossAttackedId(bossId);
    setTimeout(() => setBossAttackedId(null), 500);

    const updatedBosses = state.bosses.map((boss) => {
      if (boss.id !== bossId) return boss;
      if (boss.isDefeated) return boss;

      const updatedMilestones = boss.milestones.map((m) => {
        if (m.id === milestoneId) {
          return { ...m, completed: true };
        }
        return m;
      });

      // Calculate new health based on completed milestone damage
      const completedValue = updatedMilestones
        .filter(m => m.completed)
        .reduce((sum, m) => sum + m.damageValue, 0);
      
      const newHealth = Math.max(0, boss.maxHealth - completedValue);
      const isNowSlayed = newHealth <= 0;

      return {
        ...boss,
        milestones: updatedMilestones,
        health: newHealth,
        isDefeated: isNowSlayed
      };
    });

    // Check if boss was just slayed
    const targetBossBefore = state.bosses.find(b => b.id === bossId);
    const targetBossAfter = updatedBosses.find(b => b.id === bossId);
    const becameDefeated = targetBossBefore && !targetBossBefore.isDefeated && targetBossAfter?.isDefeated;

    let tempState = { ...state, bosses: updatedBosses };

    if (becameDefeated && targetBossAfter) {
      // Award massive rewards!
      const logMsg = `⚔️ EPIC BOSS DEFEATED: Completely destroyed "${targetBossAfter.name}" (${targetBossAfter.alias})! Earned a massive reward of +${targetBossAfter.rewardXp} XP & +${targetBossAfter.rewardGold} credits!`;
      tempState = addXpAndGold(tempState, targetBossAfter.rewardXp, targetBossAfter.rewardGold, logMsg);
    } else {
      // Just hit log
      const logMilestone = targetBossBefore?.milestones.find(m => m.id === milestoneId);
      tempState.log = [
        {
          date: new Date().toISOString().split('T')[0],
          xpGained: 0,
          goldGained: 0,
          activity: `💥 ATTACK HIT: Struck "${targetBossBefore?.name}" for ${logMilestone?.damageValue} damage! completed milestone: "${logMilestone?.title}"`
        },
        ...tempState.log
      ];
    }

    onChange(tempState);
  };

  const handleDeleteBoss = (bossId: string) => {
    onChange({
      ...state,
      bosses: state.bosses.filter(b => b.id !== bossId)
    });
  };

  return (
    <div className="space-y-6">
      {/* Boss Arena Headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
            <Swords className="w-6 h-6 text-brand-red animate-pulse" /> Boss Arena
          </h1>
          <p className="text-xs text-gray-400 mt-1">Transform heavy, daunting real-life projects into giant epic encounters. Conquer them to gain extreme rewards.</p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2.5 bg-gradient-to-r from-brand-red to-brand-orange text-black font-bold rounded-xl text-xs tracking-wider uppercase flex items-center gap-1.5 cursor-pointer shadow-lg shadow-brand-red/20 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[3px]" /> Deploy Boss Target
        </button>
      </div>

      {/* Assemble Custom Boss Form */}
      {showAddForm && (
        <form onSubmit={handleCreateBoss} className="p-5 bg-brand-bg border border-white/10 rounded-3xl space-y-4 shadow-xl">
          <h3 className="font-mono text-xs uppercase tracking-widest text-brand-red flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" /> Summon Custom Willpower Target Blockage
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Target Boss Name</label>
                <input
                  type="text"
                  required
                  value={bossName}
                  onChange={(e) => setBossName(e.target.value)}
                  placeholder="e.g. Research Thesis Behemoth / Taxation Hydra"
                  className="w-full bg-black/40 px-3 py-2 text-sm text-white rounded-xl border border-white/10 focus:outline-none focus:border-brand-red"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Psychological Sub-heading / Alias</label>
                <input
                  type="text"
                  value={bossAlias}
                  onChange={(e) => setBossAlias(e.target.value)}
                  placeholder="e.g. Brain-fog core / Procrastination catalyst"
                  className="w-full bg-black/40 px-3 py-2 text-xs text-white rounded-xl border border-white/10 focus:outline-none focus:border-brand-red"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Enemy Description</label>
                <textarea
                  value={bossDesc}
                  onChange={(e) => setBossDesc(e.target.value)}
                  placeholder="Explain why this real-world target carries immense mental weight and resistance properties."
                  rows={2}
                  className="w-full bg-black/40 px-3 py-2 text-xs text-slate-300 rounded-xl border border-white/10 focus:outline-none focus:border-brand-red"
                />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-mono uppercase text-gray-400">Tactical Milestones (Deals 25% damage each)</p>
              <div className="space-y-2">
                <input
                  type="text"
                  value={m1}
                  onChange={(e) => setM1(e.target.value)}
                  className="w-full bg-black/40 px-2 py-1.5 rounded text-xs text-white border border-white/10"
                  placeholder="Milestone 1 description"
                />
                <input
                  type="text"
                  value={m2}
                  onChange={(e) => setM2(e.target.value)}
                  className="w-full bg-black/40 px-2 py-1.5 rounded text-xs text-white border border-white/10"
                  placeholder="Milestone 2 description"
                />
                <input
                  type="text"
                  value={m3}
                  onChange={(e) => setM3(e.target.value)}
                  className="w-full bg-black/40 px-2 py-1.5 rounded text-xs text-white border border-white/10"
                  placeholder="Milestone 3 description"
                />
                <input
                  type="text"
                  value={m4}
                  onChange={(e) => setM4(e.target.value)}
                  className="w-full bg-black/40 px-2 py-1.5 rounded text-xs text-white border border-white/10"
                  placeholder="Milestone 4 description"
                />
              </div>

              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-mono text-gray-400"
                >
                  Dismantle
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-brand-red to-brand-orange text-black font-bold rounded-xl text-xs hover:brightness-110 shadow-lg shadow-brand-red/10"
                >
                  Summon Adversary
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Arena Bosses Grid list */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {state.bosses.map((boss) => {
          const hpPercentage = Math.round((boss.health / boss.maxHealth) * 100);
          const isAttacking = bossAttackedId === boss.id;

          return (
            <div 
              key={boss.id} 
              className={`rounded-3xl border border-white/10 p-5 bg-gradient-to-br from-white/5 to-white/2 relative overflow-hidden transition-all duration-300 ${
                isAttacking ? 'scale-95 animate-shake' : ''
              } ${boss.isDefeated ? 'opacity-45 border-white/5' : ''}`}
            >
              <div className="absolute top-0 right-0 p-3 select-none">
                {boss.isDefeated ? (
                  <Trophy className="w-8 h-8 text-brand-orange animate-bounce" />
                ) : (
                  <Skull className="w-8 h-8 text-white/5 animate-pulse" />
                )}
              </div>

              {/* Title Header */}
              <div className="space-y-1">
                <p className="font-mono text-[9px] uppercase tracking-widest text-brand-red font-bold">{boss.alias}</p>
                <h3 className="text-xl font-black text-white flex items-center gap-2">
                  {boss.name} {boss.isDefeated && <span className="font-mono text-xs text-emerald-400 font-bold">[DEFEATED]</span>}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mt-1">{boss.description}</p>
              </div>

              {/* Health and Damage meter */}
              <div className="space-y-1.5 mt-5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-brand-red flex items-center gap-1 font-bold"><Zap className="w-3.5 h-3.5" /> EMPOWER STABILITY:</span>
                  <span className="text-gray-200 font-bold">{boss.health} / {boss.maxHealth} HP ({hpPercentage}%)</span>
                </div>

                <div className="bg-black/40 h-3 rounded-full overflow-hidden border border-white/10">
                  <div 
                    className="h-full bg-gradient-to-r from-brand-red via-brand-orange to-[#F59E0B] rounded-full transition-all duration-500"
                    style={{ width: `${hpPercentage}%` }}
                  />
                </div>
              </div>

              {/* Milestone Checklist Attacks */}
              <div className="space-y-2 mt-5 border-t border-white/10 pt-4">
                <p className="text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Tactical Counter-Strike Milestones</p>
                
                <div className="space-y-2">
                  {boss.milestones.map((milestone) => (
                    <div 
                      key={milestone.id}
                      className={`p-3 rounded-xl flex items-center justify-between gap-3 text-xs border ${
                        milestone.completed 
                          ? 'bg-emerald-950/20 border-emerald-500/25 text-emerald-300' 
                          : 'bg-black/20 border-white/8 text-gray-300 hover:border-brand-red/20'
                      }`}
                    >
                      <span>{milestone.title}</span>

                      {milestone.completed ? (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 stroke-[3px]" />
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleCompleteMilestone(boss.id, milestone.id)}
                          className="px-2.5 py-1.5 bg-brand-red/10 border border-brand-red/25 rounded-lg font-mono text-[10px] text-brand-red hover:bg-brand-red hover:text-black transition-all flex items-center gap-1 shrink-0 active:scale-95 cursor-pointer font-bold"
                          title="Execute action"
                        >
                          <Swords className="w-3 h-3" /> Hit (HP -30)
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Reward stats display */}
              <div className="flex items-center justify-between mt-5 pt-3 border-t border-white/8">
                <div className="text-[10px] font-mono">
                  <span className="block text-gray-500 uppercase">Victory Loot:</span>
                  <span className="text-brand-cyan font-bold">+{boss.rewardXp} XP </span>
                  <span className="text-brand-orange font-bold"> • +{boss.rewardGold} Credits</span>
                </div>

                {boss.id.startsWith('boss_custom_') && (
                  <button
                    onClick={() => handleDeleteBoss(boss.id)}
                    className="text-gray-500 hover:text-brand-red transition-colors p-1 cursor-pointer"
                    title="Dissolve custom rift"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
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
