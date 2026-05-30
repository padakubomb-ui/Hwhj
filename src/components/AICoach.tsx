import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { GameState, CoachMessage } from '../types';
import { Cpu, Terminal, Send, ArrowDownCircle, Info, Sparkles } from 'lucide-react';

interface AICoachProps {
  state: GameState;
}

export default function AICoach({ state }: AICoachProps) {
  const [messages, setMessages] = useState<CoachMessage[]>([
    {
      id: 'm_init',
      sender: 'ai',
      text: `[SYSTEM DIAGNOSTIC: NEURAL CHANNEL RELAY ACTIVE]

Greetings, Agent. I am HELIOS (High-Efficiency Life Improvement Optimization System), your tactical cybernetic AI coach.

My neural sub-network is linked into your Level ${state.level} character parameters. 

Ready to debug sluggish routines? Click one of the quick command injectors below or issue a direct custom prompt. Let us optimize your bio-metrics and secure your real-life upgrade paths.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const COMMAND_PRESETS = [
    { label: '📊 Profile stats optimization diagnostic', prompt: 'Analyze my current level, attributes, and pending quests. Formulate a personalized daily schedule to optimize my progression and balance my discipline.' },
    { label: '🔥 Netrunner/Class specific habit schema', prompt: `Suggest high-yield habit upgrades fitting for my ${state.avatar.classType} character class to help me excel in studying, deep learning, and code engineering.` },
    { label: '⚠️ Slay the Procrastination Overlord boss', prompt: 'I want to defeat the Procrastination Overlord boss battle. Recommend tactical real-life willpower strategies to execute all four milestones and crush procrastination today.' },
    { label: '🛌 Circadian Sleep & Physical Defragmentation', prompt: 'Analyze my sleep and hydration stats. Outline a solid evening shut-down protocol to maximize neural recovery and wake up fully calibrated.' }
  ];

  // Auto scroll to latest chats
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || input.trim();
    if (!textToSend || loading) return;

    // Append User Message
    const userMsg: CoachMessage = {
      id: `m_user_${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: newMessages,
          userState: state
        })
      });

      if (!response.ok) {
        throw new Error('Neural transmission network failed.');
      }

      const data = await response.json();
      
      const aiMsg: CoachMessage = {
        id: `m_ai_${Date.now()}`,
        sender: 'ai',
        text: data.text || 'Operational neural link failed. Repeat transmitter test.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(p => [...p, aiMsg]);

    } catch (err: any) {
      console.error(err);
      const errorMsg: CoachMessage = {
        id: `m_error_${Date.now()}`,
        sender: 'ai',
        text: '🚨 [CONNECTION GLITCH]: Synaptic connection lost during deep sector lookup. Ensure your Gemini API key is configured correctly in the Secrets menu and retry.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(p => [...p, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-140px)] min-h-[500px]">
      
      {/* AI Coach Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
            <Cpu className="w-6 h-6 text-brand-cyan animate-pulse" /> Cyber Coach: HELIOS
          </h1>
          <p className="text-xs text-gray-400 mt-1">Converse with your neural coach to optimize real-world routines, calibrate healthy sleep, and slice procrastination.</p>
        </div>

        {/* Status link badge */}
        <div className="text-xs bg-brand-cyan/10 p-2 border border-brand-cyan/20 rounded-xl flex items-center gap-2">
          <Terminal className="w-4 h-4 text-brand-cyan animate-pulse" />
          <span className="font-mono text-[9px] text-brand-cyan tracking-widest uppercase font-bold text-glow-cyan">NEURAL_NET_READY</span>
        </div>
      </div>

      {/* Main Chat Viewframe */}
      <div className="flex-1 bg-white/5 rounded-3xl border border-white/10 overflow-hidden flex flex-col relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-cyan/5 via-transparent to-transparent pointer-events-none" />
        
        {/* Chat message space */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 custom-scrollbar">
          {messages.map((m) => {
            const isAi = m.sender === 'ai';
            return (
              <div 
                key={m.id}
                className={`flex gap-3 max-w-3xl ${isAi ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                {/* Visual Speaker Icon */}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                  isAi 
                    ? 'bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan shadow-[0_0_8px_rgba(14,240,255,0.15)]' 
                    : 'bg-white/5 border-white/10 text-gray-300'
                }`}>
                  {isAi ? <Cpu className="w-4.5 h-4.5 animate-pulse" /> : <Terminal className="w-4.5 h-4.5" />}
                </div>

                {/* Message Bubble */}
                <div className={`p-4 rounded-2xl space-y-2 relative border ${
                  isAi
                    ? 'bg-[#0f111a]/90 border-white/5 text-gray-300 rounded-tl-none'
                    : 'bg-brand-purple/20 border-brand-purple/30 text-white rounded-tr-none'
                }`}>
                  <p className="text-xs md:text-sm whitespace-pre-line leading-relaxed tracking-wide font-mono select-text">
                    {m.text}
                  </p>
                  <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 opacity-60">
                    <span className="uppercase">{isAi ? 'HELIOS_SYSTEM_CORE' : 'AGENT_COMMS'}</span>
                    <span>{m.timestamp}</span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex gap-3 mr-auto items-center">
              <div className="w-9 h-9 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan flex items-center justify-center">
                <Cpu className="w-4.5 h-4.5 animate-spin" />
              </div>
              <div className="p-3 bg-[#0f111a]/95 border border-[#1e293b] text-brand-cyan font-mono text-xs rounded-2xl rounded-tl-none animate-pulse flex items-center gap-1.5">
                Connecting neural pathways... <span className="w-1.5 h-3 bg-brand-cyan animate-blink block" style={{ animationDuration: '0.8s' }} />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Command preset selector panel */}
        <div className="p-3 bg-black/40 border-t border-white/10 shrink-0 space-y-2">
          <p className="text-[10px] font-mono uppercase tracking-wide text-gray-500 flex items-center gap-1">
            <Terminal className="w-3.5 h-3.5 text-brand-cyan" /> Neural Command Injectors:
          </p>

          <div className="flex flex-wrap gap-2">
            {COMMAND_PRESETS.map((preset, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSendMessage(preset.prompt)}
                disabled={loading}
                className="px-2.5 py-1.5 rounded-xl bg-[#0a0a0e] border border-white/5 hover:border-brand-cyan/30 text-gray-400 hover:text-brand-cyan transition-all font-mono text-[10px] text-left cursor-pointer truncate max-w-full disabled:opacity-40"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Direct Text Input Box */}
        <div className="p-4 bg-black/60 border-t border-white/10 shrink-0 flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={loading}
            placeholder="Issue direct question/request to AI systems..."
            className="flex-1 bg-black/40 px-4 py-3 text-sm text-white border border-white/10 rounded-xl focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/30 font-mono disabled:opacity-50"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!input.trim() || loading}
            className="px-5 py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-black font-bold rounded-xl text-xs uppercase tracking-wider h-auto flex items-center justify-center gap-1.5 cursor-pointer hover:brightness-110 shadow-lg shadow-brand-cyan/10 active:scale-95 disabled:opacity-40 transition-all"
          >
            Send <Send className="w-4 h-4 text-black stroke-[2.5px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
