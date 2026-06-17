import { useEffect, useState } from 'react'
import { ArrowRight, Code, Cpu, Sparkles, FolderSync } from 'lucide-react'

const SEGMENTS = [
  {
    title: 'For Developers',
    description:
      'Instantly map compiler errors, local workspace directory logs, and files straight into your AI editor chat context. Bypasses manual copying and context loss between files.',
    icon: Code,
    mapping: {
      source: 'VS Code Editor',
      sourceDetails: 'src/components/Router.jsx',
      arrowText: 'Sync Context',
      target: 'Claude Chat',
      targetDetails: 'Reasoning about router error...',
    },
  },
  {
    title: 'For Deep-Tech Engineers',
    description:
      'Coordinate simulation runs, FreeCAD modeling steps, and Python shell outputs. Keeps your workspace documentation, scripts, and model executions aligned.',
    icon: Cpu,
    mapping: {
      source: 'Local Terminal',
      sourceDetails: 'python run_octave.py',
      arrowText: 'Bridge State',
      target: 'FreeCAD Engine',
      targetDetails: 'Computing kinematic models...',
    },
  },
  {
    title: 'For Creatives & Researchers',
    description:
      'Automate browser form-filling, context gathering, and doc curation. Pull web research notes, citations, and Notion assets into structured RAG memory pools.',
    icon: FolderSync,
    mapping: {
      source: 'Chrome Browser',
      sourceDetails: 'google.com/search?q=...',
      arrowText: 'Store Memory',
      target: 'Notion Workspace',
      targetDetails: 'Creating research card...',
    },
  },
]

export function IntegrationsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setProgress(0)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % SEGMENTS.length)
          return 0
        }
        return prev + 1 // speed of transition
      })
    }, 50) // 5s per slide

    return () => clearInterval(interval)
  }, [activeIndex])

  return (
    <div className="w-full max-w-[1500px] mx-auto py-32 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#050505] text-white">
      <div className="grid lg:grid-cols-[1fr_1fr] gap-20 items-start">
        
        {/* LEFT COLUMN: Sticky Segment Selectors */}
        <div className="lg:sticky lg:top-[160px] space-y-12">
          <div>
            <span className="text-[12px] uppercase tracking-[0.25em] text-[#3B8BD4] font-semibold">
              Integrations fabric
            </span>
            <h2 className="text-[36px] md:text-[50px] font-semibold tracking-[-0.05em] mt-4 leading-tight">
              One runtime for all your tools.
            </h2>
          </div>

          <div className="space-y-6">
            {SEGMENTS.map((segment, idx) => {
              const Icon = segment.icon
              const isActive = activeIndex === idx

              return (
                <div
                  key={segment.title}
                  onClick={() => {
                    setActiveIndex(idx)
                    setProgress(0)
                  }}
                  className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-white/10 bg-white/[0.02]'
                      : 'border-transparent hover:bg-white/[0.01]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                        isActive
                          ? 'border-[#3B8BD4]/30 bg-[#3B8BD4]/5 text-[#3B8BD4]'
                          : 'border-white/5 text-white/40'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3
                        className={`text-[17px] font-medium transition-colors ${
                          isActive ? 'text-white' : 'text-white/40'
                        }`}
                      >
                        {segment.title}
                      </h3>
                    </div>
                  </div>

                  {isActive && (
                    <div className="mt-4 pl-14 space-y-4">
                      <p className="text-[13.5px] leading-relaxed text-white/50">
                        {segment.description}
                      </p>
                      {/* Progress bar */}
                      <div className="w-full h-1 bg-white/5 rounded overflow-hidden">
                        <div
                          className="h-full bg-[#3B8BD4] transition-all duration-100"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Vertically Translating Mappings */}
        <div className="w-full border border-white/5 rounded-[32px] bg-black/40 p-10 h-[480px] overflow-hidden flex flex-col justify-center relative">
          <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none" />

          {/* Sliding container */}
          <div
            className="transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1) space-y-[200px]"
            style={{ transform: `translateY(${-activeIndex * 320}px)` }}
          >
            {SEGMENTS.map((segment) => (
              <div
                key={segment.title + '-mapping'}
                className="h-[220px] flex flex-col justify-center items-center gap-8 text-center"
              >
                <div className="flex items-center gap-6 w-full max-w-[500px]">
                  
                  {/* Source Tool Card */}
                  <div className="flex-1 p-4 border border-white/5 bg-[#0A0A0C]/90 rounded-2xl shadow-xl flex flex-col items-center">
                    <div className="text-[9px] font-mono text-white/30 uppercase tracking-widest mb-1.5">Source</div>
                    <div className="text-[12.5px] text-white/80 font-medium">{segment.mapping.source}</div>
                    <div className="text-[10px] text-white/40 mt-1 font-mono">{segment.mapping.sourceDetails}</div>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex flex-col items-center gap-1.5 text-center min-w-[100px]">
                    <span className="text-[9px] font-mono text-[#3B8BD4] uppercase tracking-wider animate-pulse">
                      {segment.mapping.arrowText}
                    </span>
                    <div className="flex items-center gap-1">
                      <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#3B8BD4]" />
                      <div className="w-2 h-2 rounded-full bg-[#3B8BD4] animate-ping" />
                      <div className="h-px w-12 bg-gradient-to-r from-[#3B8BD4] to-transparent" />
                    </div>
                  </div>

                  {/* Target Tool Card */}
                  <div className="flex-1 p-4 border border-[#3B8BD4]/20 bg-[#3B8BD4]/5 rounded-2xl shadow-xl flex flex-col items-center">
                    <div className="text-[9px] font-mono text-[#3B8BD4] uppercase tracking-widest mb-1.5">Target</div>
                    <div className="text-[12.5px] text-white/80 font-medium">{segment.mapping.target}</div>
                    <div className="text-[10px] text-cyan-300 mt-1">{segment.mapping.targetDetails}</div>
                  </div>

                </div>

                <div className="flex items-center gap-2 px-4 py-2 border border-white/5 bg-white/[0.01] rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-[#3B8BD4]" />
                  <span className="text-[10px] font-mono text-white/50 tracking-wider">
                    Powered by local Gemma-4 OS context layer
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
