import { useEffect, useState } from 'react'
import { Sparkles, Terminal, FileText, Code2, MessageSquare } from 'lucide-react'

function Chrome({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <line x1="21.17" x2="12" y1="8" y2="8" />
      <line x1="3.95" x2="8.54" y1="6.06" y2="14" />
      <line x1="10.88" x2="15.46" y1="21.94" y2="14" />
    </svg>
  )
}

export function ConstellationAnimation() {
  const [phase, setPhase] = useState('before') // 'before' | 'transition' | 'after'

  useEffect(() => {
    const timer = setInterval(() => {
      setPhase((prev) => {
        if (prev === 'before') return 'transition'
        if (prev === 'transition') return 'after'
        return 'before'
      })
    }, 4500)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full h-[650px] bg-white/[0.01] border border-white/5 rounded-[40px] overflow-hidden flex items-center justify-center select-none shadow-[0_0_80px_rgba(255,255,255,0.01)]">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />

      {/* Control Switcher Buttons */}
      <div className="absolute top-6 left-6 z-30 flex gap-2 border border-white/10 rounded-full p-1 bg-black/50 backdrop-blur-md">
        {['before', 'transition', 'after'].map((p) => (
          <button
            key={p}
            onClick={() => setPhase(p)}
            className={`px-4 py-1.5 rounded-full text-[11px] font-mono tracking-wider uppercase transition-all duration-300 ${
              phase === p
                ? 'bg-[#3B8BD4] text-white'
                : 'text-white/40 hover:text-white/80'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Central Key Overlay (Transition) */}
      <div
        className={`absolute z-20 flex flex-col items-center gap-3 transition-all duration-700 pointer-events-none ${
          phase === 'transition'
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-90 translate-y-4'
        }`}
      >
        <div className="flex gap-2.5">
          <div className="px-5 py-3 border border-cyan-400/30 rounded-2xl bg-cyan-950/40 backdrop-blur-xl text-[14px] font-mono text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.2)] animate-pulse">
            ⌥ Option
          </div>
          <div className="px-10 py-3 border border-cyan-400/30 rounded-2xl bg-cyan-950/40 backdrop-blur-xl text-[14px] font-mono text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.2)] animate-pulse">
            Space
          </div>
        </div>
        <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-cyan-300">
          Invoking SHAIL
        </div>
      </div>

      {/* Signature Blue Overlay Ring (Pulsing trigger) */}
      <div
        className={`absolute z-10 rounded-full border-4 border-[#3B8BD4] pointer-events-none transition-all duration-1000 ease-in-out ${
          phase === 'transition'
            ? 'w-[750px] h-[750px] opacity-20 scale-100'
            : 'w-0 h-0 opacity-0 scale-0'
        }`}
      />

      {/* Connection Lines (SVG) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {/* Chaotic Before Lines */}
        <g
          className={`transition-opacity duration-1000 ${
            phase === 'before' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <path
            d="M 120 180 Q 250 140 380 200"
            fill="none"
            stroke="rgba(239, 68, 68, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="animate-dash"
          />
          <path
            d="M 380 260 Q 280 340 160 380"
            fill="none"
            stroke="rgba(249, 115, 22, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 160 420 Q 250 510 390 440"
            fill="none"
            stroke="rgba(239, 68, 68, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 390 480 Q 240 540 120 220"
            fill="none"
            stroke="rgba(249, 115, 22, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </g>

        {/* Structured Knowledge Graph Lines (After) */}
        <g
          className={`transition-opacity duration-1000 ${
            phase === 'after' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <path
            d="M 170 300 L 370 140"
            fill="none"
            stroke="rgba(34, 211, 238, 0.3)"
            strokeWidth="2"
          />
          <path
            d="M 170 320 L 370 230"
            fill="none"
            stroke="rgba(34, 211, 238, 0.3)"
            strokeWidth="2"
          />
          <path
            d="M 170 340 L 370 320"
            fill="none"
            stroke="rgba(34, 211, 238, 0.3)"
            strokeWidth="2"
          />
          <path
            d="M 170 360 L 370 410"
            fill="none"
            stroke="rgba(34, 211, 238, 0.3)"
            strokeWidth="2"
          />
          <path
            d="M 170 380 L 370 500"
            fill="none"
            stroke="rgba(34, 211, 238, 0.3)"
            strokeWidth="2"
          />

          {/* Node joints */}
          <circle cx="370" cy="140" r="4" className="fill-cyan-400" />
          <circle cx="370" cy="230" r="4" className="fill-cyan-400" />
          <circle cx="370" cy="320" r="4" className="fill-cyan-400" />
          <circle cx="370" cy="410" r="4" className="fill-cyan-400" />
          <circle cx="370" cy="500" r="4" className="fill-cyan-400" />
        </g>
      </svg>

      {/* Floating Warnings (Before) */}
      {phase === 'before' && (
        <div className="absolute inset-0 pointer-events-none z-10">
          <div
            className="absolute top-[80px] left-[220px] bg-red-950/70 border border-red-500/20 text-red-200 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(239,68,68,0.1)]"
            style={{ animation: 'float 4s ease-in-out infinite' }}
          >
            [Lost Decision]
          </div>
          <div
            className="absolute top-[320px] left-[260px] bg-orange-950/70 border border-orange-500/20 text-orange-200 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(249,115,22,0.1)]"
            style={{ animation: 'float 5s ease-in-out infinite 1s' }}
          >
            [Re-Explaining Context]
          </div>
          <div
            className="absolute bottom-[100px] left-[180px] bg-red-950/70 border border-red-500/20 text-red-200 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(239,68,68,0.1)]"
            style={{ animation: 'float 6s ease-in-out infinite 0.5s' }}
          >
            [Tab Overload]
          </div>
        </div>
      )}

      {/* Floating App Cards */}
      <div className="relative w-full h-full flex items-center justify-center">
        
        {/* ==================== 1. SHAIL Context Layer (Slides in during AFTER) ==================== */}
        <div
          className={`absolute left-[30px] w-[260px] border rounded-[24px] bg-[#0A0A0C]/90 p-5 backdrop-blur-md shadow-2xl transition-all duration-1000 ease-in-out z-20 ${
            phase === 'after'
              ? 'opacity-100 translate-x-0 scale-100 border-[#3B8BD4]/30 shadow-[#3B8BD4]/5'
              : 'opacity-0 -translate-x-[120px] scale-90 border-white/5 pointer-events-none'
          }`}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-lg bg-[#3B8BD4]/10 border border-[#3B8BD4]/30 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-[#3B8BD4]" />
            </div>
            <span className="text-[12px] font-mono uppercase tracking-[0.18em] text-[#3B8BD4]">
              Context Layer
            </span>
          </div>

          <div className="space-y-3">
            <div className="p-3 border border-white/5 rounded-xl bg-white/[0.01]">
              <div className="text-[9px] font-mono text-white/30 uppercase tracking-widest mb-1">Active Memory</div>
              <div className="text-[11.5px] text-white/80 font-medium">project_context_v2</div>
            </div>
            <div className="p-3 border border-[#3B8BD4]/20 rounded-xl bg-[#3B8BD4]/5">
              <div className="text-[9px] font-mono text-[#3B8BD4] uppercase tracking-widest mb-1">State Sync</div>
              <div className="text-[11.5px] text-white/80 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Linked to Claude chat
              </div>
            </div>
            <div className="p-3 border border-white/5 rounded-xl bg-white/[0.01]">
              <div className="text-[9px] font-mono text-white/30 uppercase tracking-widest mb-1">Gemma Rerank</div>
              <div className="text-[11px] text-white/60 font-mono">Terminal error mapped</div>
            </div>
          </div>
        </div>

        {/* ==================== 2. Scattered Apps / Locked alignment ==================== */}

        {/* Card A: IDE (VS Code) */}
        <div
          className={`absolute border border-white/5 bg-[#0B0B0D]/80 rounded-[20px] p-4 shadow-xl transition-all duration-1000 ease-in-out ${
            phase === 'after'
              ? 'left-[360px] top-[40px] w-[300px] rotate-0 translate-x-0'
              : phase === 'transition'
              ? 'left-[360px] top-[140px] w-[300px] rotate-0 scale-95 opacity-50'
              : 'left-[20px] top-[70px] w-[280px] -rotate-3 hover:-rotate-1'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span className="text-[11px] font-mono text-white/50">App.jsx</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <div className="font-mono text-[9.5px] text-white/60 space-y-1">
            <div className="text-cyan-400">const layout = useRef(null)</div>
            <div>const handleSync = (e) =&gt; &#123;</div>
            <div className="pl-4 text-white/30">// re-explaining context...</div>
            <div className="pl-4">syncState(layout.current)</div>
            <div>&#125;</div>
          </div>
        </div>

        {/* Card B: Claude Chat */}
        <div
          className={`absolute border border-white/5 bg-[#0B0B0D]/80 rounded-[20px] p-4 shadow-xl transition-all duration-1000 ease-in-out ${
            phase === 'after'
              ? 'left-[360px] top-[155px] w-[300px] rotate-0 translate-x-0'
              : phase === 'transition'
              ? 'left-[360px] top-[230px] w-[300px] rotate-0 scale-95 opacity-50'
              : 'right-[20px] top-[90px] w-[280px] rotate-2 hover:rotate-0'
          }`}
        >
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            <span className="text-[11px] font-mono text-white/50">Claude 3.5</span>
          </div>
          <div className="space-y-2">
            <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-white/70">
              "How should I structure the router?"
            </div>
            <div className="p-2.5 rounded-xl bg-purple-950/20 border border-purple-500/20 text-[11px] text-purple-200">
              "Can you re-explain the active layout state from your workspace?"
            </div>
          </div>
        </div>

        {/* Card C: Notion Doc */}
        <div
          className={`absolute border border-white/5 bg-[#0B0B0D]/80 rounded-[20px] p-4 shadow-xl transition-all duration-1000 ease-in-out ${
            phase === 'after'
              ? 'left-[360px] top-[270px] w-[300px] rotate-0 translate-x-0'
              : phase === 'transition'
              ? 'left-[360px] top-[320px] w-[300px] rotate-0 scale-95 opacity-50'
              : 'left-[40px] top-[330px] w-[270px] rotate-1 hover:rotate-3'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-amber-500" />
            <span className="text-[11px] font-mono text-white/50">Notion / Memory</span>
          </div>
          <p className="text-[12px] text-white/80 font-medium">Architecture Decisions</p>
          <p className="text-[10px] text-white/40 mt-1 leading-normal">
            Decided to adopt local-first architecture on April 12. Saved in prompt_draft.md...
          </p>
        </div>

        {/* Card D: Terminal */}
        <div
          className={`absolute border border-white/5 bg-[#0B0B0D]/80 rounded-[20px] p-4 shadow-xl transition-all duration-1000 ease-in-out ${
            phase === 'after'
              ? 'left-[360px] top-[385px] w-[300px] rotate-0 translate-x-0'
              : phase === 'transition'
              ? 'left-[360px] top-[410px] w-[300px] rotate-0 scale-95 opacity-50'
              : 'right-[50px] top-[370px] w-[270px] -rotate-2 hover:rotate-0'
          }`}
        >
          <div className="flex items-center gap-2 mb-3">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] font-mono text-white/50">shail-runtime</span>
          </div>
          <div className="font-mono text-[9px] text-emerald-400/90 leading-tight space-y-1">
            <div>$ npm run dev</div>
            <div className="text-red-400">Error: Cannot find module './router'</div>
            <div className="text-white/30">Refer to logs/system.log...</div>
          </div>
        </div>

        {/* Card E: Chrome Browser */}
        <div
          className={`absolute border border-white/5 bg-[#0B0B0D]/80 rounded-[20px] p-4 shadow-xl transition-all duration-1000 ease-in-out ${
            phase === 'after'
              ? 'left-[360px] top-[500px] w-[300px] rotate-0 translate-x-0'
              : phase === 'transition'
              ? 'left-[360px] top-[500px] w-[300px] rotate-0 scale-95 opacity-50'
              : 'right-[120px] bottom-[30px] w-[260px] rotate-3 hover:rotate-1'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Chrome className="w-3.5 h-3.5 text-blue-400" />
              <div className="w-16 h-3 bg-white/5 rounded" />
            </div>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="text-[9.5px] text-white/50 border border-white/5 bg-black/40 p-1.5 rounded-lg flex items-center justify-between">
            <span>github.com/ReyhanMd/...</span>
            <span className="text-[8px] px-1 border border-white/10 rounded">200 OK</span>
          </div>
        </div>

      </div>

      <style>{`
        .bg-grid-white\/\\[0\\.02\\] {
          background-size: 40px 40px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-dash {
          animation: dash 5s linear infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
      `}</style>
    </div>
  )
}
