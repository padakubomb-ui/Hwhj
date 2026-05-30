import { GameState, Achievement } from '../types';
import { 
  Trophy, Award, Zap, Activity, Cpu, Flame, BookOpen, Coins, Lock, CheckCircle 
} from 'lucide-react';

interface AchievementsProps {
  state: GameState;
}

export default function Achievements({ state }: AchievementsProps) {
  const { achievements } = state;
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return Zap;
      case 'Activity': return Activity;
      case 'Cpu': return Cpu;
      case 'Flame': return Flame;
      case 'BookOpen': return BookOpen;
      case 'Coins': return Coins;
      default: return Trophy;
    }
  };

  return (
    <div className="space-y-6">
      {/* Grid Headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
            <Trophy className="w-6 h-6 text-brand-orange animate-pulse" /> Achievements
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-sans">Review locked and unlocked tactical merits and record historical career milestones.</p>
        </div>

        {/* Total stats counters */}
        <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center gap-3">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Unlocked nodes:</span>
          <span className="text-base font-bold font-mono text-brand-orange text-glow-orange flex items-center gap-1.5 animate-pulse">
            {unlockedCount} / {achievements.length} Completed
          </span>
        </div>
      </div>

      {/* Grid List layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((ach) => {
          const AchIcon = getIconComponent(ach.icon);

          return (
            <div 
              key={ach.id}
              className={`p-5 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                ach.unlocked
                  ? 'bg-white/5 border-brand-orange/30 shadow-md shadow-brand-orange/5'
                  : 'bg-white/2 border-white/5 opacity-50'
              }`}
            >
              <div className="space-y-3">
                {/* Node upper heading */}
                <div className="flex justify-between items-start gap-2">
                  <div className={`p-2.5 rounded-xl border ${
                    ach.unlocked 
                      ? 'bg-brand-orange/10 border-brand-orange/30 text-brand-orange shadow-[0_0_10px_rgba(245,158,11,0.2)]' 
                      : 'bg-black/40 border-white/5 text-gray-500'
                  }`}>
                    <AchIcon className="w-5 h-5 animate-pulse" />
                  </div>

                  {ach.unlocked ? (
                    <span className="text-[10px] text-emerald-400 font-mono font-bold flex items-center gap-1 uppercase bg-emerald-950/20 p-1 border border-emerald-500/20 rounded-lg">
                      <CheckCircle className="w-3.5 h-3.5" /> SECURED
                    </span>
                  ) : (
                    <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1 uppercase bg-black/40 p-1 border border-white/5 rounded-lg">
                      <Lock className="w-3.5 h-3.5" /> ENCRYPTED
                    </span>
                  )}
                </div>

                {/* Body Details */}
                <div className="space-y-1">
                  <h3 className={`text-sm font-bold tracking-tight ${ach.unlocked ? 'text-white' : 'text-gray-400'}`}>
                    {ach.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{ach.description}</p>
                </div>
              </div>

              {/* Reward stats parameters */}
              <div className="pt-3 border-t border-white/8 mt-4 flex items-center justify-between text-[10px] font-mono">
                <div>
                  <span className="block text-gray-500 uppercase text-[8px] font-bold">Bonus unlocked:</span>
                  <span className={`${ach.unlocked ? 'text-brand-cyan' : 'text-gray-600'} font-bold`}>
                    +{ach.pointsReward} Skill Point(s)
                  </span>
                </div>

                {ach.unlocked && ach.unlockedAt && (
                  <span className="text-[9px] text-gray-500 text-right">
                    Processed {new Date(ach.unlockedAt).toLocaleDateString()}
                  </span>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
