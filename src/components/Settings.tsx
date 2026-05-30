import { GameState } from '../types';
import { 
  SKIN_COLORS, HAIR_STYLES, HAIR_COLORS, EYE_COLORS, CLOTHING_STYLES, CYBERWARE 
} from '../data';
import { 
  Settings as SettingsIcon, RotateCcw, Cpu, Trash2, Sliders, Info, Shield, Check 
} from 'lucide-react';

interface SettingsProps {
  state: GameState;
  onChange: (newState: GameState) => void;
  onReset: () => void;
}

export default function Settings({ state, onChange, onReset }: SettingsProps) {
  const { avatar, name } = state;

  const handleUpdateAvatar = (key: keyof typeof avatar, value: string) => {
    const updatedState = {
      ...state,
      avatar: {
        ...state.avatar,
        [key]: value
      },
      log: [
        {
          date: new Date().toISOString().split('T')[0],
          xpGained: 0,
          goldGained: 0,
          activity: `🛠️ CHASSIS COSMETIC UPDATE: Synchronized cosmetic [${key.toUpperCase()}] alteration.`
        },
        ...state.log
      ]
    };
    onChange(updatedState);
  };

  const handleConfirmReset = () => {
    if (window.confirm("🚨 WARNING: This will permanently erase all experience points, attributes, customized habits, and completed boss milestones. Erase neural data?")) {
      onReset();
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Settings headers */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-4 shrink-0">
        <SettingsIcon className="w-6 h-6 text-brand-cyan animate-pulse" />
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white font-sans">Chassis Configuration</h1>
          <p className="text-xs text-gray-400 mt-1">Calibrate neural interfaces, cosmetic suit fittings, and operational safety resets.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Core Cosmetics Calibration */}
        <div className="p-5 bg-white/5 border border-white/10 rounded-3xl space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-brand-cyan flex items-center gap-2 font-bold">
            <Sliders className="w-4 h-4" /> BIOLOGIQUE SYNAPSE FITTING
          </h3>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-450 mb-1.5 font-bold">Cyber-Skin Tone</label>
              <div className="flex flex-wrap gap-2">
                {SKIN_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleUpdateAvatar('skinColor', color)}
                    className="w-7 h-7 rounded-full border-2 transition-transform cursor-pointer"
                    style={{ 
                      backgroundColor: color, 
                      borderColor: avatar.skinColor === color ? '#fff' : 'transparent',
                      boxShadow: avatar.skinColor === color ? `0 0 10px ${color}` : ''
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-450 mb-1 font-bold">Optical Sensor Glow</label>
              <select
                value={avatar.eyeColor}
                onChange={(e) => handleUpdateAvatar('eyeColor', e.target.value)}
                className="w-full bg-[#0a0a0e] px-3 py-2.5 text-xs text-white rounded-xl border border-white/10 focus:outline-none focus:border-brand-cyan font-mono"
              >
                {EYE_COLORS.map(c => (
                  <option key={c} value={c} className="bg-[#0f111a]" style={{ color: c }}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-450 mb-1 font-bold">Filament Style</label>
              <select
                value={avatar.hairStyle}
                onChange={(e) => handleUpdateAvatar('hairStyle', e.target.value)}
                className="w-full bg-[#0a0a0e] px-3 py-2.5 text-xs text-white rounded-xl border border-white/10 focus:outline-none focus:border-brand-cyan font-mono"
              >
                {HAIR_STYLES.map(style => (
                  <option key={style} value={style} className="bg-[#0f111a]">{style}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-450 mb-1 font-bold">Filament Fiber Tint</label>
              <select
                value={avatar.hairColor}
                onChange={(e) => handleUpdateAvatar('hairColor', e.target.value)}
                className="w-full bg-[#0a0a0e] px-3 py-2.5 text-xs text-white rounded-xl border border-white/10 focus:outline-none focus:border-brand-cyan font-mono"
              >
                {HAIR_COLORS.map(c => (
                  <option key={c} value={c} className="bg-[#0f111a]" style={{ color: c }}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-450 mb-1 font-bold">Armor Suit Fitted Style</label>
              <select
                value={avatar.clothingStyle}
                onChange={(e) => handleUpdateAvatar('clothingStyle', e.target.value)}
                className="w-full bg-[#0a0a0e] px-3 py-2.5 text-xs text-white rounded-xl border border-white/10 focus:outline-none focus:border-brand-cyan font-mono"
              >
                {CLOTHING_STYLES.map(style => (
                  <option key={style} value={style} className="bg-[#0f111a]">{style}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-gray-450 mb-1 font-bold">Sub-dermal Cybernetics Integration</label>
              <select
                value={avatar.cyberware}
                onChange={(e) => handleUpdateAvatar('cyberware', e.target.value)}
                className="w-full bg-[#0a0a0e] px-3 py-2.5 text-xs text-white rounded-xl border border-white/10 focus:outline-none focus:border-brand-cyan font-mono"
              >
                {CYBERWARE.map(ware => (
                  <option key={ware} value={ware} className="bg-[#0f111a]">{ware}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* System Administration Info / Danger Zone */}
        <div className="space-y-6">
          
          {/* Mainframe System Specs */}
          <div className="p-5 bg-white/5 border border-white/10 rounded-3xl space-y-3.5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-brand-pink flex items-center gap-2 font-bold">
              <Cpu className="w-4 h-4 text-gray-400" /> MAINFRAME SPECIFICATION MATRIX
            </h3>

            <div className="space-y-2 text-xs font-mono text-gray-400">
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>SYSTEM VERSION:</span>
                <span className="text-white">ASCEND_CORE_v2.9.1</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>CONNECTED SUITE:</span>
                <span className="text-white">CLIENT_UI_SANDBOXED</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>COGNITIVE CORE INTEL:</span>
                <span className="text-brand-cyan animate-pulse">HELIOS_v3.5_FLASH</span>
              </div>
              <div className="flex justify-between">
                <span>ENCRYPTION ALGO:</span>
                <span className="text-white">SHA_512_SYNAPSE_LOCK</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-brand-cyan/5 border border-brand-cyan/10 flex gap-2 text-xs text-gray-405 leading-relaxed">
              <Info className="w-5 h-5 text-brand-cyan shrink-0" />
              <span>To authorize conversational intelligence features, confirm your Gemini API Key is linked to your workspace secrets.</span>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="p-5 bg-brand-red/5 border border-brand-red/10 rounded-3xl space-y-4">
            <div className="space-y-1">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#ef4444] flex items-center gap-2 font-bold">
                <Shield className="w-4 h-4 text-brand-red animate-pulse" /> CORE DESTRUCTION UNIT
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">Wiping structural mainframe blocks deletes all leveled parameters, custom habits, and achievements checklists permanently.</p>
            </div>

            <button
              onClick={handleConfirmReset}
              className="px-4 py-2 hover:bg-brand-red border border-brand-red/30 text-brand-red hover:text-black font-semibold rounded-xl text-xs font-mono uppercase transition-all flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <Trash2 className="w-4 h-4" /> Reset Mainframe Data
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
