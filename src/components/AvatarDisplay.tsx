import { AvatarConfig } from '../types';
import { Shield, Sparkles } from 'lucide-react';

interface AvatarDisplayProps {
  config: AvatarConfig;
  size?: 'sm' | 'md' | 'lg';
  isAnimated?: boolean;
}

export default function AvatarDisplay({ config, size = 'md', isAnimated = true }: AvatarDisplayProps) {
  const { skinColor, hairColor, eyeColor, hairStyle, clothingStyle, cyberware, classType } = config;

  const sizeClasses = {
    sm: 'w-16 h-16 text-xs',
    md: 'w-32 h-32 text-sm',
    lg: 'w-48 h-48 text-base'
  };

  return (
    <div className={`relative flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 overflow-hidden p-3 shadow-lg shadow-black/80 ${sizeClasses[size]}`}>
      {/* Background cyber radial radar grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-cyan/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.01)_1px,_transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Rotating radar scan arc */}
      {isAnimated && (
        <div className="absolute inset-0 border-t border-brand-cyan/20 rounded-full animate-spin pointer-events-none" style={{ animationDuration: '8s' }} />
      )}

      {/* Diagnostic telemetry lines */}
      <div className="absolute top-2 left-2 text-[8px] font-mono text-brand-cyan/50 uppercase select-none">
        HUD_V.{levelToCode(classType)}
      </div>
      <div className="absolute bottom-2 right-2 text-[8px] font-mono text-brand-pink/50 uppercase select-none">
        CHASSIS_SEC5
      </div>

      {/* Avatar Head Silhouette Vector representation */}
      <div className="relative w-2/3 h-2/3 flex items-center justify-center z-10 mt-1">
        {/* Holographic Glowing Circle Base */}
        <div 
          className="absolute inset-0 rounded-full border-2 border-dashed animate-pulse"
          style={{ 
            borderColor: eyeColor, 
            boxShadow: `0 0 15px ${eyeColor}40`,
            animationDuration: '3s' 
          }} 
        />

        {/* Clothing Collar Silhouette */}
        <div 
          className="absolute bottom-1 w-14 h-6 rounded-b-xl border border-t-0 z-20"
          style={{ 
            backgroundColor: `${skinColor}20`,
            borderColor: skinColor,
            boxShadow: `inset 0 -5px 10px ${skinColor}30`
          }}
        />

        {/* Head Shape */}
        <div 
          className="w-12 h-14 rounded-full border-2 relative flex items-center justify-center"
          style={{ 
            backgroundColor: '#0c0d16',
            borderColor: hairColor,
            boxShadow: `0 0 10px ${hairColor}30`
          }}
        >
          {/* Eyes / Sensors */}
          <div className="absolute top-[40%] left-2.5 flex gap-4">
            <span className="w-2.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: eyeColor, animationDuration: '2s' }} />
            <span className="w-2 h-1.5 rounded-full" style={{ backgroundColor: eyeColor }} />
            <span className="w-2 h-1.5 rounded-full" style={{ backgroundColor: eyeColor }} />
          </div>

          {/* Cyberware neural plate lines */}
          {cyberware !== 'None (Organic Purist)' && (
            <div className="absolute -right-[1px] top-[20%] w-3 h-[2px]" style={{ backgroundColor: eyeColor }} />
          )}
          {cyberware.includes('HUD') && (
            <div className="absolute top-[20%] left-1.5 w-9 h-[1px] border-b border-dashed" style={{ borderColor: eyeColor }} />
          )}

          {/* Hair Filament Style representation */}
          <div className="absolute -top-3 w-10 flex flex-col items-center">
            {hairStyle.includes('Mohawk') && (
              <div className="w-2.5 h-4 rounded-t-lg shadow-md" style={{ backgroundColor: hairColor, boxShadow: `0 -5px 12px ${hairColor}` }} />
            )}
            {hairStyle.includes('Spikes') && (
              <div className="flex gap-0.5">
                <span className="w-1.5 h-3 rounded-t" style={{ backgroundColor: hairColor }} />
                <span className="w-1.5 h-4 rounded-t" style={{ backgroundColor: hairColor }} />
                <span className="w-1.5 h-3 rounded-t" style={{ backgroundColor: hairColor }} />
              </div>
            )}
            {hairStyle.includes('Dreadlocks') && (
              <div className="flex gap-1 -mt-1">
                <span className="w-1 h-5 rounded-b" style={{ backgroundColor: hairColor }} />
                <span className="w-1 h-4 rounded-b" style={{ backgroundColor: hairColor }} />
                <span className="w-1 h-5 rounded-b" style={{ backgroundColor: hairColor }} />
              </div>
            )}
            {hairStyle.includes('Pixie') && (
              <div className="w-8 h-2.5 rounded-t-full" style={{ backgroundColor: hairColor }} />
            )}
            {hairStyle.includes('Buzz') && (
              <div className="w-10 h-1 rounded-t bg-slate-800" />
            )}
            {hairStyle.includes('Braid') && (
              <div className="w-1.5 h-6 rounded-b rotate-12" style={{ backgroundColor: hairColor }} />
            )}
            {hairStyle.includes('Pompadour') && (
              <div className="w-7 h-4 rounded-t-xl" style={{ backgroundColor: hairColor }} />
            )}
          </div>
        </div>
      </div>

      {/* Class Tag Text */}
      <div className="z-10 mt-1 uppercase font-mono text-[9px] tracking-widest px-1.5 py-0.5 rounded-lg border border-white/10 bg-black/40 font-bold" style={{ color: eyeColor }}>
        {classType}
      </div>
    </div>
  );
}

function levelToCode(classType: string): string {
  switch (classType) {
    case 'Hacker': return 'HACK.01';
    case 'Netrunner': return 'RUN.02';
    case 'Techie': return 'TECH.03';
    case 'StreetSamurai': return 'SAM.04';
    case 'BioMedic': return 'MED.05';
    default: return 'AGENT.00';
  }
}
