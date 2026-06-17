import { HelpCircle, ShieldAlert, Cpu, Layers, Milestone } from 'lucide-react'

const MILESTONES = [
  {
    phase: 'Phase 1',
    title: 'Mark 1 (The Foundational Capture Overlay)',
    status: 'In Development',
    description:
      'Passive workspace context tracking, local SQLite database indexing, local FastAPI routing engine, and secure Human-in-the-Loop overlay HUD.',
    icon: Layers,
    isCurrent: true,
  },
  {
    phase: 'Phase 2',
    title: 'The Event-Driven State-Sync Fabric',
    status: 'Planned',
    description:
      'Engineering a reactive, local-first state sync layer that continuously communicates and synchronizes updates seamlessly across your entire device ecosystem.',
    icon: Cpu,
    isCurrent: false,
  },
  {
    phase: 'Phase 3',
    title: 'Computer-Use Semantic Trees (AOM)',
    status: 'Researching',
    description:
      'Replacing fragile screen-scraping and coordinate maps entirely by standardizing a text-based Accessibility Object Model for instant, robust app control.',
    icon: Milestone,
    isCurrent: false,
  },
  {
    phase: 'Phase 4',
    title: 'Universal Cryptographic Consent Validation',
    status: 'Proposed',
    description:
      'Constructing secure cryptographic schemas to ensure complex, multi-app AI actions always remain secure, verifiable, and completely reversible by the user.',
    icon: HelpCircle,
    isCurrent: false,
  },
]

export function BlueprintRoadmap() {
  return (
    <div className="w-full bg-[#050505] text-white py-32 px-6 md:px-12 lg:px-20 border-t border-white/5 relative">
      {/* Background blueprint grid overlay */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-[0.02] pointer-events-none" />

      <div className="max-w-[1300px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-center max-w-[800px] mx-auto">
          <span className="text-[12px] uppercase tracking-[0.25em] text-[#3B8BD4] font-semibold">
            R&D Roadmap
          </span>
          <h2 className="text-[36px] md:text-[50px] font-semibold tracking-[-0.05em] mt-4 leading-tight">
            Standardizing the universal state fabric.
          </h2>
          <p className="text-[15.5px] text-white/50 mt-4 leading-relaxed">
            Where we are going: Moving from a local-first workspace overlay to a multi-device, cryptographic consent and state orchestration fabric.
          </p>
        </div>

        {/* Blueprint Milestone List */}
        <div className="relative border-l border-white/10 ml-6 pl-12 space-y-16 py-4">
          
          {/* Glowing vertical line overlay */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#3B8BD4]/50 via-cyan-400/35 to-transparent" />

          {MILESTONES.map((item, index) => {
            const Icon = item.icon

            return (
              <div key={item.phase} className="relative group">
                
                {/* Node indicator */}
                <div
                  className={`absolute -left-[61px] top-1.5 w-[38px] h-[38px] rounded-xl border flex items-center justify-center transition-all duration-300 ${
                    item.isCurrent
                      ? 'border-[#3B8BD4] bg-[#3B8BD4]/10 text-[#3B8BD4] shadow-[0_0_20px_rgba(59,139,212,0.3)]'
                      : 'border-white/10 bg-[#0A0A0C] text-white/40 group-hover:border-white/30 group-hover:text-white/80'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </div>

                {/* Milestone Card */}
                <div className="grid lg:grid-cols-[0.25fr_0.75fr] gap-8 border border-white/5 bg-white/[0.01] rounded-[24px] p-8 hover:border-white/10 transition-all duration-300">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#3B8BD4]">
                      {item.phase}
                    </span>
                    <div className="text-[14px] font-mono font-medium text-white/90 mt-2">
                      {item.title}
                    </div>
                    
                    {/* Status badge */}
                    <div
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[9px] font-mono mt-4 ${
                        item.isCurrent
                          ? 'border-[#3B8BD4]/30 bg-[#3B8BD4]/5 text-[#3B8BD4]'
                          : 'border-white/5 bg-white/[0.02] text-white/40'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${item.isCurrent ? 'bg-[#3B8BD4] animate-pulse' : 'bg-white/20'}`} />
                      {item.status}
                    </div>
                  </div>

                  <div className="flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-8">
                    <p className="text-[14px] leading-relaxed text-white/50">
                      {item.description}
                    </p>
                  </div>
                </div>

              </div>
            )
          })}
        </div>

      </div>

      <style>{`
        .bg-blueprint-grid {
          background-size: 30px 30px;
          background-image: 
            linear-gradient(to right, rgba(59, 139, 212, 0.2) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59, 139, 212, 0.2) 1px, transparent 1px);
        }
      `}</style>
    </div>
  )
}
