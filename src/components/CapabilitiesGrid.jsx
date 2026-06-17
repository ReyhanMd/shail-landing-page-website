import { useState } from 'react'
import { Sparkles, GitBranch, ArrowUpRight, Code, HelpCircle } from 'lucide-react'

export function CapabilitiesGrid() {
  const [hoveredCard, setHoveredCard] = useState(null)

  return (
    <div className="w-full max-w-[1500px] mx-auto py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#050505] text-white">
      <div className="mb-16">
        <span className="text-[12px] uppercase tracking-[0.25em] text-[#3B8BD4] font-semibold">
          Mark 1 capabilities
        </span>
        <h2 className="text-[36px] md:text-[54px] font-semibold tracking-[-0.05em] mt-4 leading-tight">
          Three pillars, one fluid layer.
        </h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* ================= CARD 1: CONTEXT LAYER ================= */}
        <div
          onMouseEnter={() => setHoveredCard(1)}
          onMouseLeave={() => setHoveredCard(null)}
          className="group relative border border-white/5 hover:border-[#3B8BD4]/30 rounded-[32px] bg-white/[0.01] p-10 overflow-hidden transition-all duration-500 flex flex-col justify-between h-[540px]"
        >
          {/* Spotlight background glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3B8BD4]/[0.01] to-transparent pointer-events-none" />

          {/* Micro-Animation */}
          <div className="relative h-[220px] w-full border border-white/5 rounded-2xl bg-black/40 overflow-hidden flex items-center justify-center">
            {/* Memory Pool (Center) */}
            <div className="absolute w-20 h-20 rounded-full border border-[#3B8BD4]/20 bg-[#3B8BD4]/5 flex items-center justify-center shadow-[0_0_40px_rgba(59,139,212,0.1)] z-10">
              <Sparkles className="w-6 h-6 text-[#3B8BD4] animate-pulse" />
            </div>

            {/* Icon streams (Hover triggers particle flows) */}
            <div className="absolute inset-0 flex items-center justify-between px-8 z-0">
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-cyan-400 font-mono text-[10px]">
                  IDE
                </div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-purple-400 font-mono text-[10px]">
                  CLD
                </div>
              </div>
            </div>

            {/* Packets flow on hover */}
            {hoveredCard === 1 && (
              <div className="absolute inset-0 pointer-events-none">
                {/* Left Stream */}
                <div className="absolute top-[102px] left-[75px] text-[8px] font-mono text-cyan-200 bg-[#3B8BD4]/10 border border-[#3B8BD4]/30 px-1.5 py-0.5 rounded animate-flow-left">
                  delta_sync
                </div>
                {/* Right Stream */}
                <div className="absolute top-[102px] right-[75px] text-[8px] font-mono text-purple-200 bg-[#3B8BD4]/10 border border-[#3B8BD4]/30 px-1.5 py-0.5 rounded animate-flow-right">
                  ctx_payload
                </div>
              </div>
            )}
          </div>

          {/* Card Content */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[22px] font-medium tracking-tight text-white/90">
                01. The Context Layer
              </h3>
              <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-[#3B8BD4] transition-colors" />
            </div>
            <p className="text-[14px] leading-relaxed text-white/50">
              Passively captures and updates everything you work with (files, browser tabs, active windows) into a local-first memory. Bypasses manual copy-paste context sharing entirely.
            </p>
          </div>
        </div>

        {/* ================= CARD 2: ORCHESTRATOR ================= */}
        <div
          onMouseEnter={() => setHoveredCard(2)}
          onMouseLeave={() => setHoveredCard(null)}
          className="group relative border border-white/5 hover:border-[#3B8BD4]/30 rounded-[32px] bg-white/[0.01] p-10 overflow-hidden transition-all duration-500 flex flex-col justify-between h-[540px]"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3B8BD4]/[0.01] to-transparent pointer-events-none" />

          {/* Micro-Animation */}
          <div className="relative h-[220px] w-full border border-white/5 rounded-2xl bg-black/40 p-5 overflow-hidden flex flex-col justify-center font-mono">
            <div className="text-[10px] text-white/30 uppercase tracking-widest mb-3 flex justify-between items-center">
              <span>Task Router</span>
              {hoveredCard === 2 && <span className="text-[#3B8BD4] text-[9px] animate-pulse">Classifying...</span>}
            </div>

            <div className="space-y-2.5 text-[11px] text-white/60 pl-2">
              <div className="flex items-center gap-2">
                <GitBranch className="w-3.5 h-3.5 text-[#3B8BD4]" />
                <span>Router.init()</span>
              </div>
              <div className={`transition-all duration-300 pl-4 border-l border-white/10 ${hoveredCard === 2 ? 'text-cyan-300' : ''}`}>
                ↳ classifyTask("sync local directory")
              </div>
              <div className={`transition-all duration-500 pl-8 border-l border-white/10 ${hoveredCard === 2 ? 'text-[#3B8BD4] opacity-100' : 'opacity-40'}`}>
                ↳ routeTo("CodeAgent") <span className="text-[9px] text-white/30">[Ollama]</span>
              </div>
              <div className={`transition-all duration-700 pl-8 border-l border-white/10 ${hoveredCard === 2 ? 'text-emerald-400 opacity-100' : 'opacity-20'}`}>
                ↳ execute(verifySuccess)
              </div>
            </div>
          </div>

          {/* Card Content */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[22px] font-medium tracking-tight text-white/90">
                02. The Orchestrator
              </h3>
              <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-[#3B8BD4] transition-colors" />
            </div>
            <p className="text-[14px] leading-relaxed text-white/50">
              Automatically routes user requests to the correct local or cloud model or triggers a background code loop. Efficient, fast task dispatching operating behind the scenes.
            </p>
          </div>
        </div>

        {/* ================= CARD 3: EXECUTOR ================= */}
        <div
          onMouseEnter={() => setHoveredCard(3)}
          onMouseLeave={() => setHoveredCard(null)}
          className="group relative border border-white/5 hover:border-[#3B8BD4]/30 rounded-[32px] bg-white/[0.01] p-10 overflow-hidden transition-all duration-500 flex flex-col justify-between h-[540px]"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3B8BD4]/[0.01] to-transparent pointer-events-none" />

          {/* Micro-Animation */}
          <div className="relative h-[220px] w-full border border-white/5 rounded-2xl bg-black/40 p-6 overflow-hidden flex flex-col justify-center">
            {/* Mock Form */}
            <div className="space-y-3 relative">
              <div className="h-8 border border-white/5 bg-white/[0.01] rounded-lg px-3 flex items-center text-[10px] text-white/40">
                {hoveredCard === 3 ? <span className="text-white/80 animate-type-text">shail-waitlist-input</span> : 'waitlist_input'}
              </div>
              <div className="flex justify-between">
                <div className="w-[70%] h-8 border border-white/5 bg-white/[0.01] rounded-lg" />
                <div className="w-[25%] h-8 bg-[#3B8BD4]/10 border border-[#3B8BD4]/30 rounded-lg flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3B8BD4]" />
                </div>
              </div>

              {/* Ghost Cursor Overlay */}
              <div
                className={`absolute w-5 h-5 rounded-full border-2 border-[#3B8BD4] bg-[#3B8BD4]/20 pointer-events-none z-20 ${
                  hoveredCard === 3
                    ? 'animate-ghost-cursor opacity-100 shadow-[0_0_10px_rgba(59,139,212,0.6)]'
                    : 'top-10 left-[60%] opacity-0'
                }`}
              />
            </div>
          </div>

          {/* Card Content */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[22px] font-medium tracking-tight text-white/90">
                03. The Executor
              </h3>
              <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-[#3B8BD4] transition-colors" />
            </div>
            <p className="text-[14px] leading-relaxed text-white/50">
              Takes physical action on your system. Controls applications, fills in web forms, and runs scripts on your behalf using a secure, human-in-the-loop validation overlay.
            </p>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes flow-left {
          0% { transform: translate(0, 0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translate(70px, 0); opacity: 0; }
        }
        @keyframes flow-right {
          0% { transform: translate(0, 0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translate(-70px, 0); opacity: 0; }
        }
        .animate-flow-left {
          animation: flow-left 1.8s linear infinite;
        }
        .animate-flow-right {
          animation: flow-right 1.8s linear infinite;
        }
        @keyframes ghost-cursor {
          0% { top: 6px; left: 10%; }
          30% { top: 6px; left: 45%; }
          50% { top: 46px; left: 85%; }
          80% { top: 46px; left: 85%; transform: scale(0.85); }
          100% { top: 6px; left: 10%; }
        }
        .animate-ghost-cursor {
          animation: ghost-cursor 4s ease-in-out infinite;
        }
        @keyframes type-text {
          0% { content: ''; }
          30% { content: 's'; }
          40% { content: 'sh'; }
          50% { content: 'sha'; }
          60% { content: 'shai'; }
          75% { content: 'shail'; }
          100% { content: 'shail'; }
        }
        .animate-type-text::after {
          content: 'shail';
          animation: type-text 4s steps(5) infinite;
        }
      `}</style>
    </div>
  )
}
