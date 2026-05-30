import { useState } from 'react';
import { GameState, CharacterClass } from '../types';
import { 
  CLASS_DESCRIPTIONS, 
  CHARACTER_CLASSES, 
  SKIN_COLORS, 
  HAIR_STYLES, 
  HAIR_COLORS, 
  EYE_COLORS, 
  CLOTHING_STYLES, 
  CYBERWARE, 
  DEFAULT_STATE 
} from '../data';
import { Terminal, Shield, Sparkles, ChevronRight, CornerDownRight, Play, Cpu } from 'lucide-react';

interface OnboardingProps {
  onComplete: (completedState: GameState) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('V_Runner');
  const [classType, setClassType] = useState<CharacterClass>('Netrunner');
  
  // Customization choices
  const [skinColor, setSkinColor] = useState('#0ef0ff');
  const [hairStyle, setHairStyle] = useState('Neonic Mohawk');
  const [hairColor, setHairColor] = useState('#ff007f');
  const [eyeColor, setEyeColor] = useState('#39ff14');
  const [clothingStyle, setClothingStyle] = useState('Grid-Runner Exo-suit');
  const [cyberware, setCyberware] = useState('Optical HUD V3');

  const [loadingMsg, setLoadingMsg] = useState('');

  const handleStartBootSequence = () => {
    setLoadingMsg('INITIALIZING ASCEND SYSTEMS...');
    setTimeout(() => {
      setLoadingMsg('SPLICING SYNAPSE NEURAL RECEPTORS...');
      setTimeout(() => {
        setLoadingMsg('SYNCHRONIZING TACTICAL MODULES...');
        setTimeout(() => {
          // Compile character details
          const startingState: GameState = {
            ...DEFAULT_STATE,
            hasCompletedOnboarding: true,
            name: name.trim() || 'Agent_X',
            avatar: {
              classType,
              skinColor,
              hairStyle,
              hairColor,
              eyeColor,
              clothingStyle,
              cyberware
            },
            // Award starter class attributes
            attributes: {
              strength: classType === 'StreetSamurai' ? 3 : 1,
              intelligence: (classType === 'Hacker' || classType === 'Netrunner') ? 3 : classType === 'Techie' ? 2 : 1,
              discipline: (classType === 'StreetSamurai' || classType === 'Hacker') ? 2 : 1,
              creativity: classType === 'Techie' ? 3 : 1,
              health: classType === 'BioMedic' ? 3 : classType === 'Netrunner' ? 2 : 1,
              socialSkills: classType === 'BioMedic' ? 2 : 1
            }
          };
          onComplete(startingState);
        }, 800);
      }, 800);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex items-center justify-center p-4 selection:bg-brand-cyan selection:text-black">
      {/* Background Matrix Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
      
      {/* Glow ambient panels */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-cyan/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-purple/10 blur-[100px] pointer-events-none" />

      <div className="max-w-xl w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl shadow-brand-cyan/5 p-6 md:p-8 relative overflow-hidden z-10">
        
        {/* Decorative corner indicators */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-cyan" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand-cyan" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand-cyan" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-cyan" />
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-brand-cyan animate-pulse" />
            <span className="font-mono text-xs tracking-widest text-brand-cyan uppercase">ASCEND PROTOCOL v2.9.1</span>
          </div>
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-orange/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan/70" />
          </div>
        </div>

        {/* Loading Screen Overlay */}
        {loadingMsg ? (
          <div className="py-20 flex flex-col items-center justify-center text-center">
            <Cpu className="w-16 h-16 text-brand-cyan animate-spin mb-6" />
            <p className="font-mono text-sm uppercase tracking-widest text-brand-cyan animate-pulse">&gt; {loadingMsg}</p>
            <div className="w-48 bg-black/40 h-1.5 rounded-full mt-4 overflow-hidden border border-white/10">
              <div className="h-full bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full animate-charge" style={{ width: '80%' }} />
            </div>
          </div>
        ) : (
          <>
            {/* Step Indicators */}
            <div className="flex items-center justify-center gap-2 mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <button
                    onClick={() => s < step && setStep(s)}
                    disabled={s >= step}
                    className={`w-8 h-8 rounded-xl font-mono text-sm font-semibold flex items-center justify-center transition-all ${
                      step === s
                        ? 'bg-gradient-to-r from-brand-cyan to-brand-purple text-black shadow-lg shadow-brand-cyan/30 border-none font-bold'
                        : step > s
                        ? 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/30 font-bold'
                        : 'bg-black/40 text-gray-500 border border-white/5'
                    }`}
                  >
                    {s}
                  </button>
                  {s < 3 && <div className={`w-8 h-[2px] ${step > s ? 'bg-brand-cyan/30' : 'bg-white/5'}`} />}
                </div>
              ))}
            </div>

            {/* Step 1: Identity Matrix */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-brand-cyan via-brand-pink to-brand-purple bg-clip-text text-transparent">
                    ESTABLISH COGNITIVE UNIT
                  </h1>
                  <p className="text-sm text-gray-400">Identify yourself in the mainframe system. Real-world upgrades commence immediately.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-brand-cyan mb-1.5 font-bold">Agent Username / Codename</label>
                    <div className="relative">
                      <Terminal className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-cyan" />
                      <input
                        type="text"
                        maxLength={16}
                        value={name}
                        onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                        className="w-full pl-10 pr-4 py-3 bg-black/40 rounded-xl border border-white/10 text-white font-mono focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/30 transition-all placeholder:text-gray-700"
                        placeholder="V_RUNNER"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-brand-cyan mb-2 font-bold">Select Archetype Base-Port</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {CHARACTER_CLASSES.map((cls) => (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => setClassType(cls)}
                          className={`p-4 rounded-xl text-left border transition-all relative ${
                            classType === cls
                              ? 'bg-brand-cyan/10 border-brand-cyan/40 shadow-md shadow-brand-cyan/10'
                              : 'bg-black/20 border-white/5 hover:border-white/10'
                          }`}
                        >
                          <p className="font-mono text-sm font-bold text-white uppercase">{cls}</p>
                          <p className="text-xs text-gray-450 mt-1 line-clamp-2 leading-relaxed font-sans">{CLASS_DESCRIPTIONS[cls]}</p>
                          {classType === cls && (
                            <div className="absolute right-3 top-3 w-2 h-2 rounded-full bg-brand-cyan shadow shadow-brand-cyan" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full py-3.5 mt-4 bg-gradient-to-r from-brand-cyan to-brand-purple text-black font-bold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-brand-cyan/20"
                >
                  Configure Hardware Looks <ChevronRight className="w-4 h-4 text-black stroke-[3px]" />
                </button>
              </div>
            )}

            {/* Step 2: Biological Refactoring (Avatar customization) */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center space-y-1">
                  <h1 className="text-2xl font-black tracking-tight text-white uppercase">CUSTOMIZE HARDWARE CHASSIS</h1>
                  <p className="text-xs text-gray-405">Alter cosmetic protocols to synthesize identity inside the security subnet.</p>
                </div>

                {/* Grid Customizer */}
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-brand-pink mb-2 font-bold">Cyber-Dermal Hue</label>
                    <div className="flex flex-wrap gap-2">
                      {SKIN_COLORS.map((c) => (
                        <button
                          key={c}
                          onClick={() => setSkinColor(c)}
                          className="w-8 h-8 rounded-full border-2 transition-transform cursor-pointer hover:scale-110"
                          style={{ 
                            backgroundColor: c, 
                            borderColor: skinColor === c ? '#fff' : 'transparent',
                            boxShadow: skinColor === c ? `0 0 10px ${c}` : ''
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-brand-cyan mb-1.5 font-bold">Synaptic Filament Style</label>
                    <select
                      value={hairStyle}
                      onChange={(e) => setHairStyle(e.target.value)}
                      className="w-full py-2.5 px-3 bg-black/40 rounded-xl border border-white/10 text-sm text-white focus:outline-none focus:border-brand-cyan"
                    >
                      {HAIR_STYLES.map(style => (
                        <option key={style} value={style} className="bg-[#0f111a] text-white">{style}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-brand-cyan mb-1.5 font-bold">Hair Color</label>
                      <select
                        value={hairColor}
                        onChange={(e) => setHairColor(e.target.value)}
                        className="w-full py-2 bg-black/40 rounded-xl border border-white/10 text-xs text-white focus:outline-none focus:border-brand-cyan"
                      >
                        {HAIR_COLORS.map(c => (
                          <option key={c} value={c} className="bg-[#0f111a]" style={{ color: c }}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-brand-cyan mb-1.5 font-bold">Optical Sensor Glow</label>
                      <select
                        value={eyeColor}
                        onChange={(e) => setEyeColor(e.target.value)}
                        className="w-full py-2 bg-black/40 rounded-xl border border-white/10 text-xs text-white focus:outline-none focus:border-brand-cyan"
                      >
                        {EYE_COLORS.map(c => (
                          <option key={c} value={c} className="bg-[#0f111a]" style={{ color: c }}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-brand-cyan mb-1.5 font-bold">Exo-Chassis Armor</label>
                    <select
                      value={clothingStyle}
                      onChange={(e) => setClothingStyle(e.target.value)}
                      className="w-full py-2.5 px-3 bg-black/40 rounded-xl border border-white/10 text-sm text-white focus:outline-none focus:border-brand-cyan"
                    >
                      {CLOTHING_STYLES.map(style => (
                        <option key={style} value={style} className="bg-[#0f111a] text-white">{style}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-brand-cyan mb-1.5 font-bold">Sub-dermal Cybernetics</label>
                    <select
                      value={cyberware}
                      onChange={(e) => setCyberware(e.target.value)}
                      className="w-full py-2.5 px-3 bg-black/40 rounded-xl border border-white/10 text-sm text-white focus:outline-none focus:border-brand-cyan"
                    >
                      {CYBERWARE.map(ware => (
                        <option key={ware} value={ware} className="bg-[#0f111a] text-white">{ware}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 bg-white/5 text-gray-300 font-bold uppercase tracking-wider text-xs border border-white/15 rounded-xl hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-black font-bold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    System Sync <ChevronRight className="w-4 h-4 text-black stroke-[3px]" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Neural Link Establishment */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h1 className="text-2xl font-black tracking-tight text-transparent bg-gradient-to-r from-brand-pink to-brand-purple bg-clip-text uppercase">
                    AUTHORIZE NEURAL STREAM
                  </h1>
                  <p className="text-xs text-gray-400">Starting configuration confirmed. Receptors are synchronized. Preparing to launch real-world combat module.</p>
                </div>

                {/* Character Profile Card Preview */}
                <div className="p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4">
                  <div className="flex items-center gap-4">
                    {/* Dummy Avatar visual container */}
                    <div className="w-16 h-16 rounded-xl border border-brand-cyan flex flex-col items-center justify-center relative overflow-hidden" style={{ boxShadow: `inset 0 0 15px ${eyeColor}50` }}>
                      <div className="w-8 h-8 rounded-full border-2" style={{ backgroundColor: skinColor, borderColor: hairColor }} />
                      <span className="text-[10px] font-mono mt-1 font-bold" style={{ color: eyeColor }}>HUD ON</span>
                    </div>

                    <div className="space-y-1">
                      <p className="font-mono text-base font-bold text-white flex items-center gap-1.5">
                        {name} <span className="text-[10px] bg-brand-cyan/10 text-brand-cyan px-1.5 py-0.5 rounded-lg border border-brand-cyan/20 uppercase font-bold">{classType}</span>
                      </p>
                      <p className="text-xs text-gray-400">Cyberware: <span className="text-brand-cyan font-mono">{cyberware}</span></p>
                      <p className="text-xs text-gray-400">Chassis style: <span className="text-brand-pink">{clothingStyle}</span></p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-3 space-y-2">
                    <p className="text-xs font-mono uppercase tracking-wide text-brand-cyan font-bold">Synaptic Starter Upgrades</p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2 rounded-xl bg-black/20 border border-white/5">
                        <span className="block text-[9px] text-gray-400 font-mono uppercase">Strength</span>
                        <span className="text-xs font-bold text-white">{classType === 'StreetSamurai' ? 3 : 1}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-black/20 border border-white/5">
                        <span className="block text-[9px] text-gray-400 font-mono uppercase">Intell.</span>
                        <span className="text-xs font-bold text-white">{(classType === 'Hacker' || classType === 'Netrunner') ? 3 : classType === 'Techie' ? 2 : 1}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-[#030712] border border-white/5">
                        <span className="block text-[9px] text-gray-400 font-mono uppercase">Health</span>
                        <span className="text-xs font-bold text-white">{classType === 'BioMedic' ? 3 : classType === 'Netrunner' ? 2 : 1}</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-center text-gray-400 pt-1 flex items-center justify-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-brand-cyan animate-pulse" /> Starting attributes determined by core class ports.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 bg-white/5 text-gray-300 font-bold uppercase tracking-wider text-xs border border-white/15 rounded-xl hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Chassis Mod
                  </button>
                  <button
                    onClick={handleStartBootSequence}
                    className="flex-1 py-3 bg-gradient-to-r from-brand-purple to-brand-pink text-white font-bold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] hover:shadow-lg hover:shadow-brand-purple/20 transition-all cursor-pointer border border-white/10"
                  >
                    Boot Mainframe <Play className="w-4 h-4 text-white stroke-[3px]" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
