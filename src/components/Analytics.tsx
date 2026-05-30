import { GameState, SkillAttributes } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, 
  AreaChart, Area, CartesianGrid
} from 'recharts';
import { 
  Dumbbell, Brain, Target, Palette, Heart, Users, Activity, RotateCcw, Clock, Trophy 
} from 'lucide-react';

interface AnalyticsProps {
  state: GameState;
}

export default function Analytics({ state }: AnalyticsProps) {
  const { attributes, log, level, xp, gold, streak } = state;

  // 1. Map attribute values for RadarChart or BarChart representation:
  const attributeData = [
    { name: 'Strength', value: attributes.strength, fullMark: 15, color: '#f97316' },
    { name: 'Intelligence', value: attributes.intelligence, fullMark: 15, color: '#0ef0ff' },
    { name: 'Discipline', value: attributes.discipline, fullMark: 15, color: '#a855f7' },
    { name: 'Creativity', value: attributes.creativity, fullMark: 15, color: '#ec4899' },
    { name: 'Health', value: attributes.health, fullMark: 15, color: '#ef4444' },
    { name: 'Social Skills', value: attributes.socialSkills, fullMark: 15, color: '#10b981' }
  ];

  // 2. Parse activity log to chart XP progress chronologically:
  // Since logs can contain Level ups with 0 XP or duplicates, group log entries by date and sum XP gains.
  const logByDateMap: Record<string, { date: string; xp: number; gold: number }> = {};
  
  // Create default records for dates if logs are sparse to look nice
  const fallbackDates = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  fallbackDates.forEach(dateStr => {
    logByDateMap[dateStr] = { date: dateStr.split('-').slice(1).join('/'), xp: 0, gold: 0 };
  });

  log.forEach(entry => {
    const dStr = entry.date;
    const formattedDate = dStr.split('-').slice(1).join('/'); // "05/30"
    if (logByDateMap[dStr]) {
      logByDateMap[dStr].xp += entry.xpGained;
      logByDateMap[dStr].gold += entry.goldGained;
    } else {
      logByDateMap[dStr] = { date: formattedDate, xp: entry.xpGained, gold: entry.goldGained };
    }
  });

  const chartData = Object.values(logByDateMap)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-7); // take last 7 days

  // Calculate high-yield attributes
  const maxAttr = Object.entries(attributes).reduce((max, cur) => cur[1] > max[1] ? cur : max, ['discipline', 1]);

  return (
    <div className="space-y-6">
      
      {/* Analytics Headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
            <Activity className="w-6 h-6 text-brand-pink animate-pulse" /> Diagnostic Analytics
          </h1>
          <p className="text-xs text-gray-400 mt-1">Holographic distribution models measuring attribute indexes and chronological experience synthesis.</p>
        </div>

        {/* Dynamic Streak tracker and gold count stats */}
        <div className="flex gap-2">
          <div className="p-2 px-3 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2 font-mono text-[10px] text-gray-300 font-bold">
            <span className="block text-gray-500 font-medium">Gold Credits:</span>
            <span className="text-brand-orange text-glow-orange font-bold font-mono">{gold}c</span>
          </div>
          <div className="p-2 px-3 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2 font-mono text-[10px] text-gray-300 font-bold">
            <span className="block text-gray-500 font-medium font-sans">Sync Streak:</span>
            <span className="text-brand-pink text-glow-pink font-bold font-mono">{streak} Days</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Stat Card 1 */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
          <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono">Operations Level:</span>
          <p className="text-2xl font-black text-brand-cyan font-mono">Tier {level}</p>
          <div className="flex items-center gap-2 text-[10px] font-mono whitespace-nowrap overflow-hidden">
            <div className="w-20 bg-black/40 h-1.5 rounded-full border border-white/5 overflow-hidden shrink-0">
              <div className="h-full bg-brand-cyan" style={{ width: `${(xp / state.xpNeeded) * 100}%` }} />
            </div>
            <span className="text-gray-400">{xp} / {state.xpNeeded} XP</span>
          </div>
        </div>

        {/* Stat Card 2 */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
          <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono">Prime Specialization:</span>
          <p className="text-2xl font-black text-brand-purple capitalize font-mono">{maxAttr[0]}</p>
          <p className="text-[10px] text-gray-405 font-mono leading-none">Strengthened to rank {maxAttr[1]} node value.</p>
        </div>

        {/* Stat Card 3 */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
          <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono">Synaptic Events Logged:</span>
          <p className="text-2xl font-black text-emerald-400 font-mono">{log.length} Relays</p>
          <p className="text-[10px] text-gray-405 font-mono leading-none">Security system operational is 100% stable.</p>
        </div>

      </div>

      {/* Visual Analytics Graphs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Recharts Attribute Distribution */}
        <div className="p-5 bg-white/5 rounded-3xl border border-white/10 shadow-lg space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-widest text-brand-cyan flex items-center gap-2 font-bold">
            🧬 SYNERGY ATTRIBUTE MATRIX
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={attributeData}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 10, fontFamily: 'monospace' }} />
                <Radar 
                  name="PowerIndex" 
                  dataKey="value" 
                  stroke="#00f0ff" 
                  fill="#00f0ff" 
                  fillOpacity={0.25} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-center text-gray-500 font-mono">Balanced attributes prevent performance bottlenecks inside the daily combat cycles.</p>
        </div>

        {/* Recharts XP Trend Area Chart */}
        <div className="p-5 bg-white/5 rounded-3xl border border-white/10 shadow-lg space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-widest text-brand-pink flex items-center gap-2 font-bold">
            📈 SYNAPTIQUE EXPERIENCE TREND (7D)
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#725aff" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#725aff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="date" stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 9, fontFamily: 'monospace' }} />
                <YAxis stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 9, fontFamily: 'monospace' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090a10', borderColor: '#725aff', borderRadius: '12px' }}
                  labelStyle={{ color: '#9ca3af', fontSize: 10, fontFamily: 'monospace' }}
                  itemStyle={{ color: '#fff', fontSize: 10, fontFamily: 'monospace' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="xp" 
                  stroke="#725aff" 
                  fillOpacity={1} 
                  fill="url(#colorXp)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-center text-gray-500 font-mono">XP counts derived from completed checklists and defeated goals bosses.</p>
        </div>

      </div>

      {/* Cyber logs terminal history */}
      <div className="p-5 bg-white/5 rounded-3xl border border-white/10 space-y-3 flex flex-col">
        <h3 className="font-mono text-xs uppercase tracking-widest text-[#93bade] flex items-center gap-2 font-bold">
          <Clock className="w-4 h-4 text-gray-400" /> HISTORICAL BIOMETRIC RECO RELAYS
        </h3>

        <div className="bg-black/40 max-y-60 overflow-y-auto p-4 rounded-2xl border border-white/5 font-mono text-[10px] space-y-2 h-48 custom-scrollbar">
          {log.map((entry, idx) => (
            <div key={idx} className="flex gap-2 text-gray-450 hover:text-white transition-colors">
              <span className="text-brand-cyan shrink-0 font-bold">[{entry.date || 'LOG'}]</span>
              <span className="flex-1 text-gray-300 font-sans text-xs">{entry.activity}</span>
              {entry.xpGained > 0 && <span className="text-brand-cyan shrink-0">+{entry.xpGained}XP</span>}
              {entry.goldGained > 0 && <span className="text-brand-orange shrink-0">+{entry.goldGained}c</span>}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
